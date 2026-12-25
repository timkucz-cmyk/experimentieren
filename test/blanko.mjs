/* Blanko-Version: freihand mit Stift und Finger, Umschalten, alte Stände, Anrede und freie Achsen ab Klasse 11.
   node test/blanko.mjs [Läufe]   (lokaler Server; BILDER=Ordner) */
import assert from 'node:assert';
import { ONLINE, URL0, seite, roh, warte, pruefeDiagramm, fuell, kontext, ende } from './browser.mjs';

const welle = ([x, y, b, h], a = .15, e = .8) => Array.from({ length: 24 }, (_, i) => [x + b * (a + (e - a) * i / 23), y + h * (.5 + .25 * Math.sin(i / 2))]);
const striche = (S, i) => S.js(`JSON.parse(localStorage.getItem('experimentieren.v1.'+${JSON.stringify(i.k)}))${i.p}`);

async function frei(b, h, dunkel, sie){
  const ctx = await kontext(), S = await seite(b, h, dunkel, ctx), k = sie ? 'leer/sie' : 'leer', N = n => `b${sie ? 'S' : ''}_${n}`;
  await S.lade(URL0 + '#' + k); await S.bild(N(1));
  // getippt, dann freihand: das Getippte bleibt
  await S.schreib('[data-r=messen][data-k=name]', 'Brenndauer'); await S.tipp('[data-um=messen]'); await warte(150);
  assert(await S.js('document.querySelector("dialog").open'), 'Schreibfläche'); await S.zieh(welle(await S.kasten('.blatt'))); await S.zieh(welle(await S.kasten('.blatt'), .3, .6));
  assert.equal(await striche(S, { k, p: '.eigen.messen.hand.striche.length' }), 2, 'Finger'); await S.bild(N('1_blatt'));
  await S.tipp('[data-zur]'); assert.equal(await striche(S, { k, p: '.eigen.messen.hand.striche.length' }), 1); await S.zieh(welle(await S.kasten('.blatt'), .3, .6));
  await S.tipp('[data-gut]'); await warte(80); assert(await S.da('.zettel .schrift') && await S.zu('[data-weiter]')); await S.schreib('[data-r=messen][data-k=zeichen]', 't'); await S.schreib('[data-r=messen][data-k=einheit]', 's');
  await S.tipp('[data-um=messen]'); assert.equal(await S.js(`document.querySelector('[data-r=messen][data-k=name]').value`), 'Brenndauer'); await S.tipp('[data-um=messen]'); assert(await S.da('.zettel .schrift'), 'Umschalten verliert Schrift'); assert(!await S.js('document.querySelector("dialog").open'));
  // Stift: danach zählt der Finger nicht mehr als Schrift
  await S.tipp('[data-um=aendern]'); await warte(150); await S.stift(welle(await S.kasten('.blatt'))); assert.equal(await striche(S, { k, p: '.eigen.aendern.hand.striche.length' }), 1, 'Stift');
  await S.zieh(welle(await S.kasten('.blatt'), .2, .4)); assert.equal(await striche(S, { k, p: '.eigen.aendern.hand.striche.length' }), 1, 'Handballen'); assert.equal(await striche(S, { k, p: '.eigen.aendern.hand.striche[0].p[5]>.5' }), true, 'Druck');
  await warte(600); await S.tipp('[data-rad]'); { const [x, y, w, z] = await S.kasten('.blatt'); await S.stift([[x + w * .4, y + z * .1], [x + w * .4, y + z * .9]]); } assert.equal(await striche(S, { k, p: '.eigen.aendern.hand.striche.length' }), 0, 'Radierer');
  await warte(600); await S.tipp('[data-rad]'); await S.stift(welle(await S.kasten('.blatt'))); await warte(600); await S.tipp('[data-gut]'); await warte(80);
  await S.schreib('[data-r=aendern][data-k=zeichen]', 't'); assert(await S.zu('[data-weiter]'), 'gleiche Zeichen'); await S.schreib('[data-r=aendern][data-k=zeichen]', 'V'); await S.schreib('[data-r=aendern][data-k=einheit]', 'ml');
  await S.bild(N('1_voll')); await S.neuLaden(); assert.equal(await S.js(`document.querySelectorAll('.zettel .schrift').length`), 2); await S.tipp('[data-weiter]');
  assert.equal(await S.js(`document.querySelectorAll('h1 .schrift').length`), 2);
  // Größen: getippt, geschrieben, Karte wieder weg
  await S.tipp('[data-plus]'); await S.schreib('#gname', 'Kerze'); if(sie) await S.schreib('#geinheit', 'cm'); await S.tipp('dialog .voll'); await S.tipp('[data-plus]'); await S.tipp('dialog [data-um]'); await warte(150); await S.stift(welle(await S.kasten('.blatt'))); await warte(600); await S.bild(N('2_dazu'));
  await S.schreib('#gzeichen', 'D'); if(sie) await S.schreib('#geinheit', 'mm'); await S.tipp('dialog .voll'); await warte(60); assert(await S.da('[data-karte=g2] .schrift'));
  await S.tipp('[data-plus]'); await S.schreib('#gname', 'Unsinn'); await S.tipp('dialog .voll'); await S.tipp('[data-karte=g3]'); await S.tipp('[data-loesch]'); assert(!await S.da('[data-karte=g3]'));
  await S.ziehKarte('m', 'aendern'); await S.ziehKarte('a', 'messen'); await S.ziehKarte('g1', 'konstant'); await S.ziehKarte('g2', sie ? 'messen' : 'konstant');
  await S.tipp('[data-pruefe]'); assert.match(await S.text('.rueck'), sie ? /Können Sie „t“/ : /Könnt ihr „t“/); await S.ziehKarte('m', 'messen'); await S.ziehKarte('a', 'aendern'); await S.bild(N(2)); await S.tipp('[data-pruefe]'); assert.match(await S.text('.rueck'), /Passt/); await S.tipp('[data-weiter]');
  // Vermutung
  assert.equal(await S.text('h1'), sie ? 'Was vermuten Sie?' : 'Was vermutet ihr?'); assert(await S.da('.je .schrift')); await S.tipp('[data-art=satz]'); await S.schreib('textarea', 'Mehr Luft, längere Zeit'); assert(!await S.zu('[data-weiter]')); await S.tipp('.satzfeld [data-um]'); await warte(150); await S.stift(welle(await S.kasten('.blatt'))); await warte(600); await S.tipp('[data-gut]'); await warte(80); assert(!await S.zu('[data-weiter]')); await S.bild(N(3)); await S.tipp('[data-weiter]');
  await S.schreib('[data-g=g1]', 'Teelicht'); if(!sie) await S.schreib('[data-g=g2]', '5'); await S.tipp('[data-fertig]'); assert(await S.da('.gruen .schrift')); await S.bild(N(4)); await S.tipp('[data-weiter]');
  // Messen
  assert.match(await S.text('th'), /V in\sml/); const dd = [[200, [9, 10]], [400, [19, 21]], [600, [30]], [800, [41, 39]]], w = [12, 11, 9, 6]; for(let i = 0; i < 4; i++){ await fuell(S, i, String(dd[i][0]), dd[i][1].map(String)); if(sie) await S.schreib(`[data-i="${i}"][data-k="g2"]`, String(w[i])); }
  if(!sie){ await pruefeDiagramm(S, dd, 1); assert(!await S.da('.achsen')); }
  else {
    const setze = (r, v) => S.js(`(()=>{const s=document.querySelector('[data-achse=${r}]');s.value='${v}';s.dispatchEvent(new Event('change'))})()`);
    const pruef = async (fx, fy, tx, ty) => { const d = await S.js(`(()=>{const s=document.querySelector('.diagramm');return{a:s.dataset.achsen.split(',').map(Number),k:[...s.querySelectorAll('.punkt')].map(c=>[+c.dataset.i,+c.getAttribute('cx'),+c.getAttribute('cy')]),n:[...s.querySelectorAll('.name')].map(e=>e.textContent.replace(/\\s/g,' '))}})()`), [x0, x1, y0, y1, l, r, u, o] = d.a; assert.deepEqual(d.n, [tx, ty]); assert.equal(d.k.length, 4); for(const [i, cx, cy] of d.k){ const m = dd[i][1].reduce((a, b) => a + b) / dd[i][1].length; assert(Math.abs(x0 + (cx - l) / (r - l) * (x1 - x0) - fx(dd[i][0], m, w[i])) < (x1 - x0) * .002); assert(Math.abs(y0 + (u - cy) / (u - o) * (y1 - y0) - fy(dd[i][0], m, w[i])) < (y1 - y0) * .002); } return d.a; };
    await pruef(x => x, (x, m) => m, 'V in ml', 't in s'); await setze('x', 'a.k'); await setze('y', 'm.q'); await pruef(x => 1 / x, (x, m) => m * m, '1/V in 1/ml', 't² in s²'); await setze('y', 'g2.x'); await setze('x', 'm.w'); await pruef((x, m) => Math.sqrt(m), (x, m, w) => w, '√t in √s', 'D in mm');
    await setze('x', 'm.x'); await S.bild(N('5_achsen')); await S.tipp('[data-null]'); const a = await pruef((x, m) => m, (x, m, w) => w, 't in s', 'D in mm'); assert(a[2] > 0, 'Achse ohne 0');
  }
  await S.neuLaden(); await S.bild(N(5)); await S.tipp('[data-weiter]');
  // Ergebnis geschrieben und getippt
  await S.tipp('[data-u=ja]'); assert(!await S.da('main .rueck')); await S.schreib('textarea', 'Getippt'); await S.tipp('.satzfeld [data-um]'); await warte(150); await S.stift(welle(await S.kasten('.blatt'))); await warte(600); await S.tipp('[data-gut]'); await warte(80); await S.bild(N(6));
  await S.neuLaden(); assert(await S.da('.satzfeld .schrift.voll')); await S.tipp('.satzfeld [data-um]'); assert.equal(await S.js('document.querySelector("textarea").value'), 'Getippt'); await S.tipp('.satzfeld [data-um]'); assert(await S.da('.satzfeld .schrift.voll'));
  if(sie) assert(!/\b(ihr|euer|eurem|eure|könnt)\b/i.test(await S.js('document.querySelector("#app").innerText')));
  // die beiden Blanko-Fassungen teilen keinen Stand
  await S.lade(URL0 + (sie ? '#leer' : '#leer/sie')); assert(!await S.da('.zettel') && !await S.js('document.querySelector("dialog").open'));
  await roh('Target.disposeBrowserContext', { browserContextId: ctx });
}

/* Stände, wie sie die erste Fassung (25.12.2026) gespeichert hat */
async function altbestand(){
  const ctx = await kontext(), S = await seite(1080, 740, false, ctx), z = (x, ...m) => ({ x, m: [...m, '', '', ''].slice(0, 3), ok: '' });
  const basis = { v: 1, versuche: 1, sortiert: true, konstant: {}, gewarnt: '', freigabe: true, n: 10, urteil: 'ja', geprueft: '', satz: 'alter Satz', zeit: Date.now(), schritt: 6, vermutung: { art: 'wort', wort: 'groesser', skizze: [] } };
  const leer = { ...basis, frage: 'a', n: 1, eigen: { messen: { name: 'Brenndauer', einheit: 's' }, aendern: { name: 'Glas', einheit: 'ml' }, weitere: [{ id: 'g1', name: 'Kerze', einheit: '' }] }, zu: { m: 'messen', a: 'aendern', g1: 'konstant' }, konstant: { g1: 'Teelicht' }, zeilen: [z('1', '2'), z('2', '4'), z('3', '6'), z('4', '8')] };
  const pendel = { ...basis, frage: 'laenge', eigen: { messen: { name: '', einheit: '' }, aendern: { name: '', einheit: '' }, weitere: [] }, zu: { laenge: 'aendern', periodendauer: 'messen', masse: 'konstant', auslenkung: 'konstant' }, konstant: { masse: '100', auslenkung: '8' }, zeilen: [z('20', '9'), z('50', '14,2'), z('80', '17,9'), z('100', '20,1')] };
  await S.lade(URL0 + '#qr'); await S.js(`localStorage.setItem('experimentieren.v1.leer',${JSON.stringify(JSON.stringify(leer))});localStorage.setItem('experimentieren.v1.fadenpendel',${JSON.stringify(JSON.stringify(pendel))})`);
  for(const [k, d, n] of [['leer', [[1, [2]], [2, [4]], [3, [6]], [4, [8]]], 1], ['fadenpendel', [[20, [9]], [50, [14.2]], [80, [17.9]], [100, [20.1]]], 10]]){
    await S.lade(URL0 + '#' + k); assert(await S.js('document.querySelector("dialog").open')); await S.tipp('dialog [value=n]'); await warte(60); assert.equal(await S.js('document.querySelector("textarea").value'), 'alter Satz'); await pruefeDiagramm(S, d, n);
    for(const s of [1, 2, 3, 4, 5]) await S.tipp(`[data-geh="${s}"]`); await pruefeDiagramm(S, d, n);
  }
  for(const l of ['#fadenpendel/laenge', '#fadenpendel/masse', '#fadenpendel/auslenkung']){ await S.lade(URL0 + l); assert.equal(await S.js(`document.querySelectorAll('[data-f]').length`), 1); }
  await roh('Target.disposeBrowserContext', { browserContextId: ctx });
}
async function startseite(b, h, dunkel){
  const ctx = await kontext(), S = await seite(b, h, dunkel, ctx); await S.lade(URL0); let n = 0; const links = [];
  for(const k of await S.js(`[...document.querySelectorAll('[data-klasse]')].map(e=>e.dataset.klasse)`)){ await S.tipp(`[data-klasse="${k}"]`); await S.bild('start_' + k); links.push(...await S.js(`[...document.querySelectorAll('.themen a')].map(a=>a.getAttribute('href'))`)); n++; }
  assert.equal(new Set(links).size, 2 * await S.js('EXPERIMENT_LISTE.length')); assert.equal(n, 4);
  await S.tipp('[data-klasse="9"]'); await S.tipp('a[href="#qr/feder"]'); await warte(150); await S.tipp('[data-q="feder/federn"]'); assert.equal(await S.text('.link'), ONLINE + '#feder/federn'); await S.bild('start_qr');
  await S.js(`(()=>{const s=document.querySelector('select');s.value='leer';s.dispatchEvent(new Event('change'))})()`); await warte(150); await S.tipp('[data-q="leer/sie"]'); assert.equal(await S.text('.link'), ONLINE + '#leer/sie');
  await S.tipp('header a'); await warte(100); assert.equal(await S.js(`document.querySelector('[data-klasse="9"]').getAttribute('aria-pressed')`), 'true');
  await S.tipp('.themen a[href="#hebel"]'); await warte(200); assert(await S.da('[data-f=kraftarm]'));
  await roh('Target.disposeBrowserContext', { browserContextId: ctx });
}
await ende([['blanko hoch', () => frei(820, 1180)], ['blanko quer', () => frei(1080, 740)], ['ab 11 hoch, dunkel', () => frei(768, 954, true, true)], ['ab 11 quer', () => frei(1180, 820, false, true)], ['alte Stände', altbestand], ['Startseite', () => startseite(1180, 820)], ['Startseite hoch, dunkel', () => startseite(820, 1180, true)], ['Startseite Handy', () => startseite(390, 740)]]);
