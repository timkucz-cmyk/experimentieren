/* Fadenpendel und Blanko im Detail, mit Touch in Chrome ohne Fenster.
   node test/durchlauf.mjs [Läufe, z. B. 0,3]   (lokaler Server muss laufen, siehe README; BILDER=Ordner legt Bilder ab) */
import assert from 'node:assert';
import { ONLINE, URL0, roh, warte, seite, T, de, pruefeDiagramm, fuell, kontext, ende } from './browser.mjs';

async function fadenpendel(b, h, dunkel){
  const ctx = await kontext(), S = await seite(b, h, dunkel, ctx);
  await S.lade(URL0 + '#fadenpendel'); await S.bild('1_frage');
  assert(await S.zu('[data-weiter]') && await S.zu('[data-geh="2"]') && await S.zu('[data-geh="5"]'));
  await S.tipp('[data-f=laenge]'); await S.tipp('[data-weiter]'); await S.bild('2_sortieren');
  assert(await S.zu('[data-pruefe]'));
  // absichtlich falsch: Karten ziehen und antippen gemischt
  await S.ziehKarte('periodendauer', 'aendern'); assert(await S.da('[data-feld=aendern] [data-karte=periodendauer]'), 'Ziehen');
  await S.tipp('[data-karte=laenge]'); await S.tipp('[data-hier=messen]'); assert(await S.da('[data-feld=messen] [data-karte=laenge]'), 'Tippen');
  await S.ziehKarte('masse', 'konstant'); await S.ziehKarte('auslenkung', 'konstant');
  await S.tipp('[data-pruefe]'); assert.match(await S.text('.rueck'), /direkt einstellen/); assert(!await S.da('.unklar') && !await S.da('.ablage small')); assert(await S.zu('[data-geh="3"]'));
  await S.ziehKarte('periodendauer', 'konstant'); await S.tipp('[data-karte=laenge]'); await S.tipp('[data-hier=aendern]'); await S.ziehKarte('masse', 'aendern');
  await S.tipp('[data-pruefe]'); assert.match(await S.text('.rueck'), /Woran liegt es dann/); assert(await S.da('.ablage small') && !await S.da('.unklar'));
  await S.ziehKarte('masse', 'konstant'); await S.tipp('[data-pruefe]'); assert.match(await S.text('.rueck'), /am Ende wissen/); assert(await S.da('.unklar[data-karte=periodendauer]')); await S.bild('2_falsch');
  await S.ziehKarte('periodendauer', 'messen'); await S.neuLaden(); assert(!await S.js('document.querySelector("dialog").open')); assert(await S.da('[data-feld=messen] [data-karte=periodendauer]'), 'Neuladen');
  await S.tipp('[data-pruefe]'); assert.match(await S.text('.rueck'), /Passt/); await S.bild('2_passt'); await S.tipp('[data-weiter]');
  // Vermutung: Skizze, dann Worte
  await S.bild('3_worte'); await S.tipp('[data-art=skizze]');
  const m = await S.js(`(()=>{const r=document.querySelector('.malen svg').getBoundingClientRect();return[r.x,r.y,r.width,r.height]})()`);
  await S.zieh(Array.from({ length: 20 }, (_, i) => [m[0] + m[2] * (.12 + .04 * i), m[1] + m[3] * (.8 - .03 * i)])); assert(!await S.zu('[data-weiter]')); await S.bild('3_skizze');
  await S.tipp('[data-art=wort]'); await S.tipp('[data-w=gleich]'); await S.tipp('[data-weiter]');
  // Freigabe
  assert(!await S.da('.gruen') && await S.zu('[data-fertig]') && await S.zu('[data-geh="5"]')); await S.schreib('[data-g=masse]', '100'); await S.schreib('[data-g=auslenkung]', '45');
  await S.tipp('[data-fertig]'); assert.match(await S.text('.rueck'), /höchstens 10°/); await S.bild('4_werte'); await S.schreib('[data-g=auslenkung]', '8'); await S.tipp('[data-fertig]'); assert(await S.da('.gruen')); await S.bild('4_gruen'); await S.tipp('[data-weiter]');
  // Messen: 4. Punkt um eine Schwingung verzählt
  await S.bild('5_leer'); const xs = [20, 35, 50, 65, 80, 100], ab = [.08, -.05, .1, 0, -.07, .04], daten = [];
  await S.tipp('[data-mehr]');
  for(let i = 0; i < 6; i++){ const t = v => +(((i === 3 ? 11 : 10) * T(xs[i], 8)) + v).toFixed(2), w = [t(ab[i]), t(-ab[i] / 2)]; daten.push([xs[i], w]); await fuell(S, i, String(xs[i]), w.map(v => de(v, 2))); if(i < 3) assert(await S.zu('[data-weiter]')); }
  await pruefeDiagramm(S, daten, 10); assert.match(await S.text('.hinweis'), /65 cm: nachmessen/); assert.equal(await S.js(`document.querySelectorAll('.ring').length`), 1); await S.bild('5_ausreisser');
  await S.neuLaden(); await pruefeDiagramm(S, daten, 10); assert.match(await S.text('.hinweis'), /65 cm/);
  await S.tipp('[data-ok]'); assert(!await S.da('.ring')); await pruefeDiagramm(S, daten, 10);   // bleibt im Diagramm
  await S.schreib('[data-i="3"][data-k="0"]', '99'); assert.match(await S.text('.hinweis'), /65 cm/);
  const w = [16.21, 16.12]; daten[3][1] = w; await fuell(S, 3, '65', w.map(v => de(v, 2))); assert.equal(await S.text('.hinweis'), ''); await pruefeDiagramm(S, daten, 10);
  await S.schreib('[data-i="0"][data-k="2"]', 'abc'); assert(await S.da('input.falsch')); await S.schreib('[data-i="0"][data-k="2"]', ''); assert(!await S.da('input.falsch'));
  await S.schreib('[data-i="0"][data-k="x"]', '0,2'); assert.match(await S.text('.hinweis'), /Zentimetern/); await S.schreib('[data-i="0"][data-k="x"]', '20');
  await S.tipp('[data-hilfe]'); assert(await S.js('document.querySelector("dialog").open')); await S.bild('5_hilfe'); await S.tipp('dialog button'); await S.bild('5_fertig'); await S.tipp('[data-weiter]');
  // Ergebnis: Vermutung „bleibt gleich“, Messwerte steigen
  await S.tipp('[data-u=ja]'); assert.match(await S.text('main .rueck'), /Diagramm/); await S.tipp('[data-u=nein]'); assert(!await S.da('main .rueck')); await S.schreib('textarea', 'Je länger das Pendel, desto größer die Periodendauer.'); await pruefeDiagramm(S, daten, 10); await S.bild('6_ergebnis');
  await S.neuLaden(); assert.match(await S.js('document.querySelector("textarea").value'), /Je länger/);
  // zurück und Sortierung ändern: Freigabe erlischt, Messwerte bleiben
  await S.tipp('[data-geh="2"]'); await S.ziehKarte('masse', 'aendern'); assert(await S.zu('[data-geh="4"]') && await S.zu('[data-geh="5"]')); await S.ziehKarte('masse', 'konstant'); await S.tipp('[data-pruefe]'); await S.tipp('[data-geh="4"]'); await S.tipp('[data-fertig]'); await S.tipp('[data-weiter]'); await pruefeDiagramm(S, daten, 10);
  // neu gescannt in neuem Tab: Nachfrage
  const S2 = await seite(b, h, dunkel, ctx); await S2.lade(URL0 + '#fadenpendel'); assert(await S2.js('document.querySelector("dialog").open')); await S2.bild('0_schon'); await S2.tipp('dialog [value=n]'); assert(await S2.da('.mess')); await S2.tipp('[data-neu]'); await S2.tipp('dialog [value=j]'); assert(await S2.da('[data-f]') && await S2.zu('[data-weiter]'));
  assert(!/github\.io\/?"/.test(await S2.js('document.documentElement.outerHTML')));
  // vorgegebene Fragen Masse und Auslenkung: ohne Einfluss, keine Fehlhinweise
  for(const [f, werte, fest] of [['masse', [50, 100, 150, 200], x => T(60)], ['auslenkung', [5, 10, 15, 20], x => T(60, x)]]){
    await S2.lade(URL0 + '#fadenpendel/' + f); assert.equal(await S2.js(`document.querySelectorAll('[data-f]').length`), 1); await S2.tipp('[data-weiter]');
    for(const g of ['masse', 'auslenkung', 'laenge', 'periodendauer']) await S2.ziehKarte(g, g === f ? 'aendern' : g === 'periodendauer' ? 'messen' : 'konstant');
    await S2.tipp('[data-pruefe]'); await S2.tipp('[data-weiter]'); await S2.tipp('[data-w=groesser]'); await S2.tipp('[data-weiter]');
    for(const g of ['masse', 'auslenkung', 'laenge']) if(g !== f) await S2.schreib(`[data-g=${g}]`, g === 'laenge' ? '60' : g === 'masse' ? '100' : '5');
    await S2.tipp('[data-fertig]'); await S2.tipp('[data-weiter]'); await S2.tipp('[data-n="20"]'); const dd = [];
    for(let i = 0; i < 4; i++){ const v = +(20 * fest(werte[i]) + [.1, -.08, .05, -.04][i]).toFixed(2); dd.push([werte[i], [v]]); await fuell(S2, i, String(werte[i]), [de(v, 2)]); }
    await pruefeDiagramm(S2, dd, 20); assert.equal(await S2.text('.hinweis'), ''); await S2.tipp('[data-weiter]'); await S2.tipp('[data-u=ja]'); assert(await S2.da('main .rueck'), f); await S2.tipp('[data-u=nein]'); assert(!await S2.da('main .rueck')); await S2.bild('6_' + f);
  }
  await roh('Target.disposeBrowserContext', { browserContextId: ctx });
}
async function leer(b, h){
  const ctx = await kontext(), S = await seite(b, h, false, ctx);
  await S.lade(URL0); await S.bild('0_start'); await S.tipp('.kacheln a[href="#leer"]'); await warte(80); await S.bild('1_leer');
  await S.schreib('[data-r=messen][data-k=name]', 'Brenndauer'); await S.schreib('[data-r=messen][data-k=einheit]', 's'); assert(await S.zu('[data-weiter]')); await S.schreib('[data-r=aendern][data-k=name]', '<b>Glas"größe'); await S.schreib('[data-r=aendern][data-k=einheit]', 'in ml');
  await S.tipp('[data-weiter]'); assert.equal(await S.text('h1'), 'Hängt Brenndauer von <b>Glas"größe ab?');
  await S.ziehKarte('m', 'messen'); await S.ziehKarte('a', 'aendern'); await S.tipp('[data-pruefe]'); assert.match(await S.text('.rueck'), /noch beeinflussen/);
  await S.tipp('[data-plus]'); await S.schreib('#gname', 'Kerze'); await S.tipp('dialog .voll'); await S.ziehKarte('g1', 'konstant'); await S.bild('2_leer'); await S.tipp('[data-pruefe]'); assert.match(await S.text('.rueck'), /Passt/); await S.tipp('[data-weiter]');
  await S.tipp('[data-w=groesser]'); await S.tipp('[data-weiter]'); await S.schreib('[data-g=g1]', 'Teelicht, neu'); await S.tipp('[data-fertig]'); await S.bild('4_leer'); await S.tipp('[data-weiter]');
  const dd = [[200, [9, 10, 9.5]], [400, [19, 21]], [600, [30]], [800, [41, 39]]]; for(let i = 0; i < 4; i++) await fuell(S, i, String(dd[i][0]), dd[i][1].map(v => String(v).replace('.', ',')));
  await pruefeDiagramm(S, dd, 1); await S.neuLaden(); await pruefeDiagramm(S, dd, 1); await S.bild('5_eigen'); await S.tipp('[data-weiter]'); await S.tipp('[data-u=ja]'); assert(!await S.da('main .rueck')); await S.bild('6_eigen');
  await S.lade(URL0 + '#gibtsnicht'); assert.match(await S.text('.rueck'), /nicht gefunden/);
  await S.lade(URL0 + '#qr'); await warte(100); assert.equal(await S.text('.link'), ONLINE + '#lampenkette'); await S.lade(URL0 + '#qr/fadenpendel'); await warte(100); await S.tipp('[data-q="fadenpendel/laenge"]'); assert.equal(await S.text('.link'), ONLINE + '#fadenpendel/laenge'); await S.bild('qr');
  await roh('Target.disposeBrowserContext', { browserContextId: ctx });
}
await ende([['Pendel hoch', () => fadenpendel(820, 1180)], ['Pendel quer', () => fadenpendel(1180, 820)], ['Pendel quer klein, dunkel', () => fadenpendel(1024, 698, true)], ['leer hoch', () => leer(768, 954)], ['leer quer', () => leer(1080, 740)], ['leer Handy', () => leer(390, 740)]]);
