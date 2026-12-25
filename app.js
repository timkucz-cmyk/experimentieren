/* Ablauf und Oberfläche. Links: #<id>, #<id>/<frage>, #leer (Blanko), #leer/sie (Blanko ab Klasse 11), #qr, #qr/<id> */
'use strict';
const app = document.getElementById('app'), dlg = document.getElementById('dialog');
const $ = (s, e = app) => e.querySelector(s), $$ = (s, e = app) => [...e.querySelectorAll(s)];
const SCHRITTE = [['frage', 'Frage'], ['sortieren', 'Sortieren'], ['vermuten', 'Vermuten'], ['freigabe', 'Freigabe'], ['messen', 'Messen'], ['ergebnis', 'Ergebnis']];
const FELDER = [['aendern', 'verändere ich', 'stelle ich ein', 'aendern'], ['messen', 'messe ich', 'lese ich ab', 'ablesen'], ['konstant', 'halte ich konstant', 'bleibt immer gleich', 'konstant']];
const WORT = { groesser: 'größer', kleiner: 'kleiner', gleich: 'bleibt gleich' };
const LEER = { id: 'leer', titel: 'Blanko', frei: true, groessen: [], fragen: [], messung: {}, mindestpunkte: 4, tipps: [] };

let E = null, Z = null, vorgabe = '', sie = false, wahl = null;   // Experiment, Zustand, vorgegebene Frage, angetippte Karte

/* ---------- Speichern: nur auf diesem Gerät ---------- */
const VOR = 'experimentieren.v1.';
const speicher = {
  lies(k){ try { return JSON.parse(localStorage.getItem(VOR + k)); } catch { return null; } },
  schreib(k, v){ try { localStorage.setItem(VOR + k, JSON.stringify(v)); } catch { /* privat oder voll: weiter ohne Speichern */ } },
  weg(k){ try { localStorage.removeItem(VOR + k); } catch { /* egal */ } },
  putzen(){ try { Object.keys(localStorage).filter(k => k.startsWith(VOR)).forEach(k => { const v = JSON.parse(localStorage.getItem(k)); if(!v || Date.now() - v.zeit > 30 * 864e5) localStorage.removeItem(k); }); } catch { /* egal */ } },
  sitzung(k){ try { const da = sessionStorage.getItem(VOR + k); sessionStorage.setItem(VOR + k, '1'); return !!da; } catch { return false; } },
};
const schluessel = () => E.id + (sie ? '/sie' : vorgabe ? '/' + vorgabe : '');
const anrede = (du, s) => sie ? s : du;
const sichern = () => { Z.zeit = Date.now(); speicher.schreib(schluessel(), Z); };
const zeile = () => ({ x: '', m: ['', '', ''], ok: '' });
const frisch = () => ({ v: 1, schritt: 1, frage: vorgabe, eigen: { messen: { name: '', einheit: '' }, aendern: { name: '', einheit: '' }, weitere: [] },
  zu: {}, versuche: 0, sortiert: false, vermutung: { art: 'wort', wort: '', skizze: [] }, konstant: {}, gewarnt: '', freigabe: false,
  n: E.messung.teiler?.start || 1, zeilen: Array.from({ length: 5 }, zeile), urteil: '', geprueft: '', satz: '' });

/* ---------- Abgeleitetes ---------- */
const groessen = () => !E.frei ? E.groessen : [
  eigene('m', Z.eigen.messen), ...Z.eigen.weitere.map(g => eigene(g.id, g)), eigene('a', Z.eigen.aendern)];
/* Handgeschriebene Größe: name ist das getippte Kurzzeichen (Tabelle, Achsen), hand das Schriftbild */
function eigene(id, q){ const s = q.hand?.an ? q.hand : null; return { id, name: s ? s.zeichen : q.name, einheit: q.einheit || '', hand: beschrieben(s) ? s : null }; }
const bildName = (g, gross) => g.hand ? schriftBild(g.hand, g.name, gross) : esc(g.name);
const rollen = () => E.frei ? { aendern: 'a', messen: 'm' } : { aendern: Z.frage, messen: E.messgroesse };
const gr = rolle => groessen().find(g => g.id === rollen()[rolle]);
const mitArtikel = g => (g.artikel ? g.artikel + ' ' : '') + bildName(g);
const weitereMessung = () => sie ? groessen().filter(g => g.id !== 'm' && Z.zu[g.id] === 'messen') : [];
const inEinheit = g => g.name + (g.einheit ? ' in\u00a0' + g.einheit : '');
const mitEinheit = (w, e) => w + (e ? (e === '°' ? '' : ' ') + e : '');
const konstante = () => groessen().filter(g => Z.zu[g.id] === 'konstant');
const frageBild = () => E.frei ? (Z.frage ? `Hängt ${bildName(gr('messen'))} von ${bildName(gr('aendern'))} ab?` : '') : esc(E.fragen.find(f => f.id === Z.frage)?.text || '');
const opt = () => ({ n: E.messung.teiler ? Z.n : 1, ablesung: E.messung.ablesung || 0, verlauf: E.fragen.find(f => f.id === Z.frage)?.verlauf ?? E.messung.verlauf });
const satzDa = (o) => o.satzHand?.an ? beschrieben(o.satzHand) : !!(o.satz || '').trim();
const vermutet = () => ({ wort: () => !!Z.vermutung.wort, skizze: () => Z.vermutung.skizze.length > 1, satz: () => satzDa(Z.vermutung) })[Z.vermutung.art]();
const verschieden = ps => new Set(ps.map(p => p.x)).size;
function erreichbar(){
  if(!Z.frage) return 1;
  if(!Z.sortiert) return 2;
  if(!vermutet()) return 3;
  if(!Z.freigabe) return 4;
  return verschieden(KERN.punkte(Z.zeilen, opt())) >= E.mindestpunkte ? 6 : 5;
}

/* ---------- Rahmen ---------- */
const sag = t => { document.getElementById('ansage').textContent = t; };
function frag(text, ja, nein, dann, sonst){
  dlg.innerHTML = `<p>${esc(text)}</p><div class="reihe"><button class="pille" value="n">${esc(nein)}</button><button class="pille voll" value="j">${esc(ja)}</button></div>`;
  dlg.onclick = e => { const b = e.target.closest('button'); if(b){ dlg.onclose = null; dlg.close(); b.value === 'j' ? dann() : sonst?.(); } };
  dlg.onclose = () => sonst?.();
  dlg.showModal();
}
function geh(n){ Z.schritt = Math.min(n, erreichbar()); wahl = null; sichern(); zeichne(); }
function rahmen(titel, inhalt, fuss){
  const max = erreichbar();
  app.className = 'schritt' + Z.schritt;
  app.innerHTML = `<header><button class="rund" data-neu aria-label="Neu anfangen">${icon('neu')}</button>
    <nav aria-label="Schritte">${SCHRITTE.map(([i, t], k) => { const n = k + 1, zu = n > max; return `<button data-geh="${n}" class="${n === Z.schritt ? 'jetzt' : n < Z.schritt ? 'war' : ''}" ${zu ? 'disabled' : ''} ${n === Z.schritt ? 'aria-current="step"' : ''} aria-label="${n} ${t}">${icon(zu ? 'konstant' : i)}<span>${t}</span></button>`; }).join('')}</nav>
    ${E.tipps.length ? `<button class="rund" data-hilfe aria-label="Messtipps">${icon('hilfe')}</button>` : '<span class="rund"></span>'}</header>
    <main>${titel ? `<h1>${titel}</h1>` : ''}${inhalt}</main><footer>${fuss}</footer>`;
  $$('[data-geh]').forEach(b => b.onclick = () => geh(+b.dataset.geh));
  $('[data-neu]').onclick = () => frag('Alles löschen und neu anfangen?', 'Neu anfangen', 'Zurück', () => { Z = frisch(); geh(1); });
  const h = $('[data-hilfe]'); if(h) h.onclick = hilfe;
  scrollTo(0, 0);
}
const knopfWeiter = (an, text = 'Weiter') => `<button class="pille voll gross" data-weiter ${an ? '' : 'disabled'}>${text}${icon('weiter')}</button>`;
function hilfe(){
  dlg.innerHTML = `<div class="tipps">${E.tipps.map(t => `<figure>${PFADE[t.bild] ? icon(t.bild) : `<svg viewBox="0 0 120 120" aria-hidden="true">${t.bild}</svg>`}<figcaption>${esc(t.text)}</figcaption></figure>`).join('')}</div><div class="reihe"><button class="pille voll">Alles klar</button></div>`;
  dlg.onclose = null; dlg.onclick = e => { if(e.target.closest('button') || e.target === dlg) dlg.close(); };
  dlg.showModal();
}
const zeichne = () => [frage, sortieren, vermuten, freigeben, messen, ergebnis][Z.schritt - 1]();

/* ---------- 1 Frage ---------- */
function frage(){
  if(E.frei) return eigeneFrage();
  const fr = vorgabe ? E.fragen.filter(f => f.id === vorgabe) : E.fragen;
  rahmen('Was wollen wir herausfinden?', `<div class="zwei"><div class="bild">${E.bild}</div><div class="liste">${fr.map(f => `<button class="wahl${Z.frage === f.id ? ' an' : ''}" data-f="${f.id}" aria-pressed="${Z.frage === f.id}">${icon(E.groessen.find(g => g.id === f.id).icon)}<span>${esc(f.text)}</span></button>`).join('')}</div></div>`, knopfWeiter(Z.frage));
  const an = $(`.bild [data-g="${Z.frage}"]`); if(an) an.classList.add('an');
  $$('[data-f]').forEach(b => b.onclick = () => {
    const f = b.dataset.f; if(f === Z.frage) return;
    const setze = () => { Z = { ...frisch(), frage: f }; sichern(); frage(); };
    Z.zeilen.some(z => z.x || z.m.some(Boolean)) ? frag('Neue Frage? Die Messwerte werden gelöscht.', 'Neue Frage', 'Zurück', setze) : setze();
  });
  $('[data-weiter]').onclick = () => geh(2);
}
function eigeneFrage(){
  const feld = (r, bsp, e) => { const q = Z.eigen[r], s = q.hand, frei = s?.an, wer = r === 'messen' ? 'erste Größe' : 'zweite Größe';
    return `<span class="feld${frei ? ' frei' : ''}">${frei ? `<button class="zettel" data-zettel="${r}" aria-label="${wer} schreiben">${beschrieben(s) ? schriftBild(s, s.zeichen) : icon('stift')}</button><input class="einheit" data-r="${r}" data-k="zeichen" maxlength="8" placeholder="Zeichen" aria-label="${wer}, Kurzzeichen" value="${esc(s.zeichen)}" autocomplete="off" autocapitalize="off">`
      : `<input data-r="${r}" data-k="name" maxlength="24" placeholder="${bsp}" aria-label="${wer}" value="${esc(q.name)}" autocomplete="off">`}<input class="einheit" data-r="${r}" data-k="einheit" maxlength="8" placeholder="${e}" aria-label="Einheit" value="${esc(q.einheit)}" autocomplete="off" autocapitalize="off">${umschalter(frei, r)}</span>`; };
  rahmen('Was wollen wir herausfinden?', `<div class="satz"><b>Hängt</b>${feld('messen', 'z. B. Brenndauer', 'in s')}<b>von</b>${feld('aendern', 'z. B. Glasgröße', 'in ml')}<b>ab?</b></div>`, knopfWeiter(false));
  const gut = () => { const [a, b] = ['messen', 'aendern'].map(r => { const q = Z.eigen[r]; return q.hand?.an ? (beschrieben(q.hand) ? q.hand.zeichen : '') : q.name; }); return a && b && a.toLowerCase() !== b.toLowerCase(); };
  const pruefe = () => { Z.frage = gut() ? 'a' : ''; sichern(); $('[data-weiter]').disabled = !Z.frage; };
  $$('input').forEach(i => i.oninput = () => {
    const q = Z.eigen[i.dataset.r], w = i.value.trim();
    if(i.dataset.k === 'zeichen') q.hand.zeichen = w; else q[i.dataset.k] = i.dataset.k === 'einheit' ? w.replace(/^in\s+/, '') : w;
    pruefe();
  });
  const zettel = r => schreibDialog(Z.eigen[r].hand, () => { eigeneFrage(); if(beschrieben(Z.eigen[r].hand) && !Z.eigen[r].hand.zeichen) $(`[data-r="${r}"][data-k="zeichen"]`).focus(); });
  $$('[data-zettel]').forEach(b => b.onclick = () => zettel(b.dataset.zettel));
  $$('[data-um]').forEach(b => b.onclick = () => { const q = Z.eigen[b.dataset.um]; q.hand ||= neueSchrift(); q.hand.an = !q.hand.an; sichern(); eigeneFrage(); if(q.hand.an && !beschrieben(q.hand)) zettel(b.dataset.um); });
  pruefe(); $('[data-weiter]').onclick = () => geh(2);
}

/* ---------- Tippen oder freihand ---------- */
const umschalter = (frei, was) => `<button type="button" class="rund um" data-um="${was}" aria-label="${frei ? 'Tippen' : 'Freihand schreiben'}">${icon(frei ? 'tastatur' : 'stift')}</button>`;
function schreibDialog(s, danach){
  dlg.innerHTML = `<div data-blatt></div><div class="reihe"><button class="pille voll gross" data-gut>Fertig${icon('freigabe')}</button></div>`;
  dlg.className = 'breit'; dlg.onclick = null; dlg.onclose = () => { dlg.className = ''; dlg.innerHTML = ''; sichern(); danach(); };
  dlg.showModal(); papier(dlg.querySelector('[data-blatt]'), s, sichern);
  dlg.querySelector('[data-gut]').onclick = () => dlg.close();
}
/* Satz an o.satz (getippt) und o.satzHand (geschrieben) */
const satzBild = o => o.satzHand?.an ? (beschrieben(o.satzHand) ? schriftBild(o.satzHand, 'Handschrift', 0) : '') : `<span class="kurz">${esc(o.satz)}</span>`;
const satzfeld = (o, bsp, name) => `<div class="satzfeld">${o.satzHand?.an ? `<button class="zettel" data-satz aria-label="${name} schreiben">${beschrieben(o.satzHand) ? satzBild(o) : icon('stift')}</button>` : `<textarea maxlength="220" rows="3" placeholder="${bsp}" aria-label="${name}">${esc(o.satz || '')}</textarea>`}${umschalter(o.satzHand?.an, 'satz')}</div>`;
function satzBinden(o, geaendert, neu){
  const t = $('.satzfeld textarea'), z = $('[data-satz]'), u = $('.satzfeld [data-um]'), schreibe = () => schreibDialog(o.satzHand, neu);
  if(t) t.oninput = () => { o.satz = t.value; sichern(); geaendert(); };
  if(z) z.onclick = schreibe;
  if(u) u.onclick = () => { o.satzHand ||= neueSchrift(); o.satzHand.an = !o.satzHand.an; sichern(); neu(); if(o.satzHand.an && !beschrieben(o.satzHand)) schreibe(); };
}

/* ---------- 2 Sortieren ---------- */
function sortieren(meldung){
  const gs = groessen(), rest = gs.filter(g => !Z.zu[g.id]), fertig = !rest.length;
  const marken = meldung && Z.versuche > 2 ? meldung.falsch : [];
  const karte = g => `<button class="karte${wahl === g.id ? ' an' : ''}${marken.includes(g.id) ? ' unklar' : ''}" data-karte="${g.id}" aria-pressed="${wahl === g.id}">${g.hand ? `<span class="hand">${bildName(g, 1.9)}<small>${esc(g.name)}</small></span>` : `${icon(g.icon || 'karte')}<span>${esc(g.name)}</span>`}${marken.includes(g.id) ? '<i>?</i>' : ''}</button>`;
  const fuss = Z.sortiert ? `<p class="rueck gut">${icon('freigabe')}Passt!</p>${knopfWeiter(true)}`
    : `${meldung ? `<p class="rueck">${esc(meldung.text)}</p>` : ''}<button class="pille voll gross" data-pruefe ${fertig ? '' : 'disabled'}>Prüfen</button>`;
  rahmen(frageBild(), `<div class="stapel" data-feld="">${rest.map(karte).join('')}${!E.frei ? '' : /^g/.test(wahl || '') ? `<button class="karte neu" data-loesch>${icon('weg')}<span>Karte weg</span></button>` : `<button class="karte neu" data-plus>${icon('plus')}<span>Größe</span></button>`}</div>
    <div class="felder">${FELDER.map(([id, t, u, i]) => `<div class="ablage ${id}" data-feld="${id}" role="group" aria-label="${t}"><button class="kopf" data-hier="${id}">${icon(i)}<b>${t}</b>${Z.versuche > 1 ? `<small>${u}</small>` : ''}</button>${gs.filter(g => Z.zu[g.id] === id).map(karte).join('')}</div>`).join('')}</div>`, fuss);
  if(meldung) sag(meldung.text);
  const lege = (id, feld) => {
    if((Z.zu[id] || '') !== feld){ if(feld) Z.zu[id] = feld; else delete Z.zu[id]; Z.sortiert = false; Z.freigabe = false; }
    wahl = null; sichern(); sortieren();
  };
  $$('[data-karte]').forEach(k => ziehbar(k, lege));
  $$('[data-feld]').forEach(f => f.onclick = e => {
    const k = e.target.closest('[data-karte]');
    if(k && !wahl){ wahl = k.dataset.karte; return sortieren(meldung); }
    if(k && k.dataset.karte === wahl){ wahl = null; return sortieren(meldung); }
    if(!e.target.closest('[data-plus], [data-loesch]') && wahl) lege(wahl, f.dataset.feld);
  });
  const plus = $('[data-plus]'); if(plus) plus.onclick = () => neueGroesse();
  const lo = $('[data-loesch]'); if(lo) lo.onclick = () => { Z.eigen.weitere = Z.eigen.weitere.filter(g => g.id !== wahl); delete Z.zu[wahl]; delete Z.konstant[wahl]; Z.sortiert = Z.freigabe = false; wahl = null; sichern(); sortieren(); };
  const p = $('[data-pruefe]'); if(p) p.onclick = () => {
    const m = KERN.sortierung(groessen(), Z.zu, rollen(), sie, sie && weitereMessung().length < 3);
    if(m.ok){ Z.sortiert = true; sag('Passt!'); } else if(m.art !== 'nichtskonstant') Z.versuche++;
    wahl = null; sichern(); sortieren(m.ok ? null : m);
  };
  const w = $('[data-weiter]'); if(w) w.onclick = () => geh(3);
}
/* Scrollen beim Ziehen und Zeichnen verhindern. Nicht über touch-action:none: Chrome schluckt danach den nächsten Tipp. */
const festhalten = e => e.addEventListener('touchmove', t => { if(t.cancelable) t.preventDefault(); }, { passive: false });
/* Ziehen mit Finger, Stift, Maus. Unter 8 px Weg bleibt es ein Antippen (click). */
function ziehbar(k, lege){
  let x0, y0, zieht = false; festhalten(k);
  const ziel = e => document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-feld]');
  k.onpointerdown = e => { if(!e.isPrimary || e.button) return; x0 = e.clientX; y0 = e.clientY; zieht = false; k.setPointerCapture(e.pointerId); };
  k.onpointermove = e => {
    if(x0 === undefined) return;
    if(!zieht && Math.hypot(e.clientX - x0, e.clientY - y0) < 8) return;
    zieht = true; k.classList.add('zieht'); k.style.transform = `translate(${e.clientX - x0}px,${e.clientY - y0}px)`;
    const z = ziel(e); $$('.ueber').forEach(f => f !== z && f.classList.remove('ueber')); z?.classList.add('ueber');
  };
  const aus = () => { x0 = undefined; k.classList.remove('zieht'); k.style.transform = ''; $$('.ueber').forEach(f => f.classList.remove('ueber')); };
  // Neu zeichnen erst nach touchend, sonst geht der nächste Tipp verloren
  k.onpointerup = e => {
    if(x0 === undefined) return;
    const z = zieht && ziel(e), war = zieht; aus();
    if(war){ const halt = s => { s.stopPropagation(); s.preventDefault(); }; addEventListener('click', halt, true); setTimeout(() => removeEventListener('click', halt, true), 60); if(z) setTimeout(() => lege(k.dataset.karte, z.dataset.feld)); }
  };
  k.onpointercancel = aus;
}
function neueGroesse(q = { name: '', einheit: '', hand: neueSchrift() }){
  const s = q.hand;
  dlg.innerHTML = `<p>Was könnte das Ergebnis noch beeinflussen?</p><form><div class="feld">${s.an ? '' : `<input id="gname" maxlength="24" aria-label="Größe" autocomplete="off" value="${esc(q.name)}">`}<span ${s.an ? 'class="lang"' : 'hidden'} data-blatt></span>${umschalter(s.an, 'g')}</div>
    <div class="reihe">${s.an ? `<input id="gzeichen" class="einheit" maxlength="8" placeholder="Zeichen" aria-label="Kurzzeichen" value="${esc(s.zeichen)}" autocomplete="off" autocapitalize="off">` : ''}${sie ? `<input id="geinheit" class="einheit" maxlength="8" placeholder="Einheit" aria-label="Einheit" value="${esc(q.einheit)}" autocomplete="off" autocapitalize="off">` : ''}<button type="button" class="pille" data-zurueck>Zurück</button><button class="pille voll">Dazu</button></div></form>`;
  const f = dlg.querySelector('form'), i = f.querySelector('#gname'), z = f.querySelector('#gzeichen'), e = f.querySelector('#geinheit');
  const lies = () => { if(i) q.name = i.value.trim(); if(z) s.zeichen = z.value.trim(); if(e) q.einheit = e.value.trim().replace(/^in\s+/, ''); };
  dlg.onclose = () => { dlg.className = ''; }; dlg.onclick = null; dlg.className = s.an ? 'breit' : '';
  f.querySelector('[data-zurueck]').onclick = () => dlg.close();
  f.querySelector('[data-um]').onclick = () => { lies(); s.an = !s.an; neueGroesse(q); };
  f.onsubmit = ev => {
    ev.preventDefault(); lies(); const n = s.an ? s.zeichen : q.name;
    if(s.an && !beschrieben(s)) return;
    if(!n || groessen().some(g => g.name.toLowerCase() === n.toLowerCase())) return (i || z).focus();
    const nr = 1 + Math.max(0, ...Z.eigen.weitere.map(g => +g.id.slice(1)));
    Z.eigen.weitere.push({ id: 'g' + nr, ...q, name: q.name, hand: s.an || beschrieben(s) ? s : undefined }); Z.sortiert = Z.freigabe = false; dlg.close(); sichern(); sortieren();
  };
  if(!dlg.open) dlg.showModal();
  if(s.an) papier(f.querySelector('[data-blatt]'), s, () => {}); else i.focus();
}

/* ---------- 3 Vermuten ---------- */
function vermuten(){
  const a = gr('aendern'), m = gr('messen'), v = Z.vermutung;
  const tab = (id, i, t) => `<button data-art="${id}" aria-pressed="${v.art === id}">${icon(i)}${t}</button>`;
  rahmen(anrede('Was vermutet ihr?', 'Was vermuten Sie?'), `<div class="segment">${tab('wort', 'groesser', 'Je … desto')}${tab('skizze', 'messen', 'Skizze')}${E.frei ? tab('satz', 'tastatur', 'Eigener Satz') : ''}</div>` + (v.art === 'satz' ? satzfeld(v, 'Ich vermute, …', 'Vermutung') : v.art === 'wort'
    ? `<p class="je">Je größer <b>${mitArtikel(a)}</b>, desto …</p><div class="drei">${Object.entries(WORT).map(([id, t]) => `<button class="wahl hoch${v.wort === id ? ' an' : ''}" data-w="${id}" aria-pressed="${v.wort === id}">${icon(id)}<b>${t}</b><span>${bildName(m)}</span></button>`).join('')}</div>`
    : `<div class="malen">${skizze(v.skizze, a.name, m.name)}</div>`), knopfWeiter(vermutet()));
  $$('[data-art]').forEach(b => b.onclick = () => { v.art = b.dataset.art; sichern(); vermuten(); });
  $$('[data-w]').forEach(b => b.onclick = () => { v.wort = b.dataset.w; Z.geprueft = ''; sichern(); vermuten(); });
  const s = $('.malen svg'); if(s) malen(s);
  satzBinden(v, () => { $('[data-weiter]').disabled = !vermutet(); }, vermuten);
  $('[data-weiter]').onclick = () => geh(4);
}
function malen(s){
  const v = Z.vermutung, linie = $('.linie', s); let an = false; festhalten(s);
  const ort = e => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(s.getScreenCTM().inverse()), k = w => Math.min(1, Math.max(0, w)); return [k((p.x - 30) / 340), k((230 - p.y) / 200)].map(w => +w.toFixed(3)); };
  s.onpointerdown = e => { if(!e.isPrimary) return; an = true; s.setPointerCapture(e.pointerId); v.skizze = [ort(e)]; linie.setAttribute('d', ''); };
  s.onpointermove = e => { if(!an) return; const p = ort(e), l = v.skizze[v.skizze.length - 1]; if(p[0] > l[0] + 0.012){ v.skizze.push(p); linie.setAttribute('d', skizzenPfad(v.skizze)); } };
  s.onpointerup = s.onpointercancel = () => {
    if(!an) return; an = false; const k = v.skizze;
    if(k.length < 2 || k[k.length - 1][0] - k[0][0] < 0.3){ v.skizze = []; linie.setAttribute('d', ''); }   // zu kurz: neu ansetzen
    Z.geprueft = ''; sichern(); $('[data-weiter]').disabled = !vermutet();
  };
}
const vermutungKurz = () => Z.vermutung.art === 'satz' ? satzBild(Z.vermutung) : Z.vermutung.art === 'wort'
  ? `<span class="kurz">${bildName(gr('aendern'))} größer ${icon('weiter')} ${bildName(gr('messen'))} ${WORT[Z.vermutung.wort]}</span>` : skizze(Z.vermutung.skizze, gr('aendern').name, gr('messen').name);

/* ---------- 4 Freigabe ---------- */
const sicher = () => E.sicherheit ? `<p class="achtung">${icon('achtung')}${esc(E.sicherheit)}</p>` : '';
function freigeben(){
  const a = gr('aendern'), m = gr('messen'), ks = konstante();
  if(Z.freigabe){
    rahmen('', `<div class="gruen"><p class="los">${icon('freigabe')}Aufbauen!</p><div class="plan">
      <div>${icon('aendern')}<b>${bildName(a)}</b></div><div>${icon('ablesen')}<b>${[m, ...weitereMessung()].map(g => bildName(g)).join('<br>')}</b></div><div>${icon('konstant')}<b>${ks.map(g => `${bildName(g)}: ${esc(mitEinheit(Z.konstant[g.id], g.einheit))}`).join('<br>')}</b></div><div>${icon('vermuten')}${vermutungKurz()}</div></div>${sicher()}</div>`,
      `<button class="pille gross" data-plan>${icon('stift')}Ändern</button>${knopfWeiter(true, 'Messen')}`);
    $('[data-plan]').onclick = () => { Z.freigabe = false; sichern(); freigeben(); };
    $('[data-weiter]').onclick = () => geh(5);
    return;
  }
  rahmen('Was bleibt konstant – auf welchem Wert?', `${sicher()}<div class="werte">${ks.map(g => `<label>${icon(g.icon || 'konstant')}<span>${bildName(g)}</span><span class="feld"><input data-g="${g.id}" aria-label="${esc(g.name)}" maxlength="${E.frei || g.text ? 24 : 7}" ${E.frei || g.text ? `placeholder="${esc(g.beispiel || '')}"` : 'inputmode="decimal"'} autocomplete="off" value="${esc(Z.konstant[g.id] || '')}">${g.einheit ? `<em>${esc(g.einheit)}</em>` : ''}</span></label>`).join('')}</div>`,
    `<p class="rueck" hidden></p><button class="pille voll gross" data-fertig>Plan fertig${icon('freigabe')}</button>`);
  const fertig = $('[data-fertig]'), melde = t => { const r = $('.rueck'); r.textContent = t; r.hidden = !t; if(t) sag(t); };
  const gefuellt = () => ks.every(g => (Z.konstant[g.id] || '').trim());
  fertig.disabled = !gefuellt();
  $$('[data-g]').forEach(i => { i.oninput = () => { Z.konstant[i.dataset.g] = i.value.trim(); Z.gewarnt = ''; melde(''); sichern(); fertig.disabled = !gefuellt(); }; });
  enterWeiter($$('[data-g]'));
  fertig.onclick = () => {
    if(!E.frei) for(const g of ks) if(!g.text){
      const w = KERN.zahl(Z.konstant[g.id]);
      if(w === null || Number.isNaN(w)){ $(`[data-g="${g.id}"]`).focus(); return melde(`${g.name}: bitte eine Zahl`); }
      const key = g.id + Z.konstant[g.id];   // außerhalb des Bereichs: einmal hinweisen, dann gilt die Entscheidung der Gruppe
      if(g.bereich && (w < g.bereich[0] || w > g.bereich[1]) && !Z.gewarnt.includes(`|${key}|`)){ Z.gewarnt += `|${key}|`; sichern(); return melde(g.bereichText); }
    }
    Z.freigabe = true; sichern(); freigeben(); sag('Aufbauen!');
  };
}
const enterWeiter = l => l.forEach((i, k) => { i.enterKeyHint = 'next'; i.addEventListener('keydown', e => { if(e.key === 'Enter'){ e.preventDefault(); (l[k + 1] || i).focus(); } }); });

/* ---------- Freie Achsen (Blanko ab Klasse 11) ---------- */
const FORMEN = { x: [v => v, n => n, e => e], q: [v => v * v, n => n + '²', e => e && e + '²'], w: [v => Math.sqrt(v), n => '√' + n, e => e && '√' + e], k: [v => 1 / v, n => '1/' + n, e => e && '1/' + e] };
const achsen = () => { const da = ['a', 'm', ...weitereMessung().map(g => g.id)], gut = (w, sonst) => da.includes((w || '').split('.')[0]) ? w : sonst; return { x: gut(Z.achsen?.x, 'a.x'), y: gut(Z.achsen?.y, 'm.x'), null: Z.achsen?.null !== false }; };
const klammer = (n, f) => f !== 'x' && /[^\p{L}\d]/u.test(n) ? `(${n})` : n;
function achsenWahl(){
  if(!sie) return '';
  const w = achsen(), gs = [gr('aendern'), gr('messen'), ...weitereMessung()];
  const wahl = r => `<label>${r}<select data-achse="${r}" aria-label="${r}-Achse">${gs.map(g => Object.entries(FORMEN).map(([f, [, n]]) => `<option value="${g.id}.${f}"${w[r] === g.id + '.' + f ? ' selected' : ''}>${esc(n(klammer(g.name, f)))}</option>`).join('')).join('')}</select></label>`;
  return `<div class="achsen">${wahl('y')}${wahl('x')}<button class="pille" data-null aria-pressed="${w.null}">ab 0</button></div>`;
}
function achsenBinden(neu){
  $$('[data-achse]').forEach(s => s.onchange = () => { Z.achsen = { ...achsen(), [s.dataset.achse]: s.value }; sichern(); neu(); });
  const n = $('[data-null]'); if(n) n.onclick = () => { Z.achsen = { ...achsen(), null: !achsen().null }; n.setAttribute('aria-pressed', Z.achsen.null); sichern(); neu(); };
}
function freiesDiagramm(ps, auf){
  const w = achsen(), g = r => groessen().find(q => q.id === w[r].split('.')[0]), f = r => w[r].split('.')[1];
  const roh = (p, id) => id === 'a' ? p.x : id === 'm' ? p.y : KERN.zahl(Z.zeilen[p.i].w?.[id]);
  const wert = (p, r) => { const v = roh(p, g(r).id); return v === null ? NaN : FORMEN[f(r)][0](v); };
  const text = r => { const q = g(r), [, n, e] = FORMEN[f(r)], ein = e(klammer(q.einheit, f(r))); return n(klammer(q.name, f(r))) + (ein ? ' in\u00a0' + ein : ''); };
  const aus = ps.map(p => { const q = { i: p.i, x: wert(p, 'x'), y: wert(p, 'y'), u: 0 };
    if(g('y').id === 'm' && p.u > 0){ const e = [p.y - p.u, p.y + p.u].map(FORMEN[f('y')][0]); if(e.every(Number.isFinite)){ q.u = p.u; q.lo = Math.min(...e); q.hi = Math.max(...e); } }
    return q; }).filter(q => Number.isFinite(q.x) && Number.isFinite(q.y));
  return diagramm(aus, text('x'), text('y'), auf, !w.null);
}

/* ---------- 5 Messen ---------- */
function messwerte(){
  const o = opt(), ps = KERN.punkte(Z.zeilen, o), hin = KERN.auffaellig(Z.zeilen, o), a = gr('aendern'), m = gr('messen');
  const b = a.bereichVariiert || a.bereich, bt = a.bereichVariiert ? a.bereichVariiertText : a.bereichText;
  if(b) ps.forEach(p => { if((p.x < b[0] || p.x > b[1]) && Z.zeilen[p.i].ok !== KERN.marke(Z.zeilen[p.i])) hin.unshift({ i: p.i, art: 'bereich', text: bt }); });
  return { o, ps, hin, a, m, bild: () => { const auf = new Set(hin.filter(h => h.art !== 'bereich').map(h => h.i)); return sie ? freiesDiagramm(ps, auf) : diagramm(ps, inEinheit(a), inEinheit(m), auf); } };
}
const yStellen = p => E.messung.stellen === undefined ? komma(p.y) : komma(p.y, E.messung.stellen);
function messen(){
  const a = gr('aendern'), m = gr('messen'), t = E.messung.teiler, wm = weitereMessung();
  const kopf = t ? `${E.messung.eingabe.replace('{n}', Z.n)}${E.messung.einheit ? ' in\u00a0' + E.messung.einheit : ''}` : inEinheit(m);
  const feld = (z, i, k) => `<td><input inputmode="decimal" maxlength="9" autocomplete="off" data-i="${i}" data-k="${k}" aria-label="Zeile ${i + 1}, ${k === 'x' ? esc(a.name) : 'Messung ' + (k + 1)}" value="${esc(k === 'x' ? z.x : z.m[k])}"></td>`;
  const extra = (z, i) => wm.map(g => `<td><input inputmode="decimal" maxlength="9" autocomplete="off" data-i="${i}" data-k="${g.id}" aria-label="Zeile ${i + 1}, ${esc(g.name)}" value="${esc(z.w?.[g.id] || '')}"></td>`).join('');
  rahmen('', `<div class="zwei mess"><div>${t ? `<div class="segment klein"><span>${esc(t.wort)}</span>${t.wahl.map(n => `<button data-n="${n}" aria-pressed="${Z.n === n}">${n}</button>`).join('')}</div>` : ''}
    <table><thead><tr><th rowspan="2">${esc(inEinheit(a)).replace(/–/g, '–\u200b')}</th><th colspan="3">${esc(kopf)}</th><th rowspan="2">${esc(t ? inEinheit(m) : 'Mittel\u00adwert')}</th>${wm.map(g => `<th rowspan="2">${esc(inEinheit(g))}</th>`).join('')}</tr><tr><th>1</th><th>2</th><th>3</th></tr></thead>
    <tbody>${Z.zeilen.map((z, i) => `<tr data-z="${i}">${feld(z, i, 'x')}${[0, 1, 2].map(k => feld(z, i, k)).join('')}<td class="y"></td>${extra(z, i)}</tr>`).join('')}</tbody></table>
    <button class="pille mehr" data-mehr>${icon('plus')}Zeile</button></div><div>${achsenWahl()}<div class="graf"></div></div></div>`,
    `<div class="hinweis" aria-live="polite"></div><span class="punkte"></span>${knopfWeiter(false)}`);
  $$('[data-n]').forEach(b => b.onclick = () => { Z.n = +b.dataset.n; sichern(); messen(); });
  $('[data-mehr]').onclick = () => { Z.zeilen.push(zeile()); sichern(); messen(); $(`[data-i="${Z.zeilen.length - 1}"]`).focus(); };
  $$('tbody input').forEach(i => i.oninput = () => {
    const z = Z.zeilen[i.dataset.i]; const k = i.dataset.k, w = i.value.trim(); if(k === 'x') z.x = w; else if(/^\d$/.test(k)) z.m[k] = w; else (z.w ||= {})[k] = w;
    Z.geprueft = ''; sichern(); messAuffrischen();
  });
  enterWeiter($$('tbody input'));
  $('[data-weiter]').onclick = () => geh(6);
  achsenBinden(messAuffrischen);
  messAuffrischen();
}
function messAuffrischen(){
  const { ps, hin, a, bild } = messwerte(), auf = new Set(hin.map(h => h.i));
  $('.graf').innerHTML = bild();
  $$('tbody input').forEach(i => i.classList.toggle('falsch', Number.isNaN(KERN.zahl(i.value))));
  $$('tbody tr').forEach(r => { const p = ps.find(q => q.i === +r.dataset.z); r.classList.toggle('auf', auf.has(+r.dataset.z)); $('.y', r).textContent = p ? yStellen(p) : ''; });
  const h = hin[0], n = verschieden(ps), soll = E.mindestpunkte;
  $('.hinweis').innerHTML = h ? `<p class="rueck">${esc(mitEinheit(komma(ps.find(p => p.i === h.i).x), a.einheit))}: ${esc(h.text || `nachmessen?${E.messung.verdacht ? ' ' + E.messung.verdacht : ''}`)}</p><button class="pille" data-ok>Stimmt so</button>` : '';
  if(h) $('[data-ok]').onclick = () => { Z.zeilen[h.i].ok = KERN.marke(Z.zeilen[h.i]); sichern(); messAuffrischen(); };
  $('.punkte').innerHTML = n < soll ? `<span role="img" aria-label="${n} von ${soll} Messpunkten">${Array.from({ length: soll }, (_, k) => `<i class="${k < n ? 'da' : ''}"></i>`).join('')}</span>` : '';
  $('[data-weiter]').disabled = n < soll;
  $$('[data-geh="6"]').forEach(b => { b.disabled = n < soll; b.innerHTML = icon(n < soll ? 'konstant' : 'ergebnis') + '<span>Ergebnis</span>'; });
}

/* ---------- 6 Ergebnis ---------- */
function ergebnis(){
  const { o, ps, bild } = messwerte(), U = [['ja', 'freigabe', 'bestätigt'], ['nein', 'weg', 'nicht bestätigt'], ['unklar', 'hilfe', 'noch unklar']];
  const vt = Z.vermutung.art === 'satz' ? null : Z.vermutung.art === 'wort' ? Z.vermutung.wort : KERN.skizzenTendenz(Z.vermutung.skizze);
  const schief = KERN.widerspruch(Z.urteil, vt, KERN.tendenz(ps, o));
  rahmen('Stimmt die Vermutung?', `<div class="zwei"><div>${achsenWahl()}<div class="graf">${bild()}</div></div><div class="liste"><div class="alt">${icon('vermuten')}${vermutungKurz()}</div>
    <div class="drei">${U.map(([id, i, t]) => `<button class="wahl hoch ${id}${Z.urteil === id ? ' an' : ''}" data-u="${id}" aria-pressed="${Z.urteil === id}">${icon(i)}<span>${t}</span></button>`).join('')}</div>
    ${schief ? `<p class="rueck">${anrede('Passt das zu eurem Diagramm?', 'Passt das zu Ihrem Diagramm?')}</p>` : ''}
    ${satzfeld(Z, 'Unsere Messwerte zeigen: …', 'Ergebnissatz')}</div></div>`,
    `<button class="pille gross" data-frage>${icon('neu')}Neue Frage</button>`);
  $$('[data-u]').forEach(b => b.onclick = () => { Z.urteil = b.dataset.u; sichern(); ergebnis(); });
  satzBinden(Z, () => {}, ergebnis); achsenBinden(() => { $('.graf').innerHTML = messwerte().bild(); });
  $('[data-frage]').onclick = $('[data-neu]').onclick;
}

/* ---------- Start und QR ---------- */
const ONLINE = 'https://timkucz-cmyk.github.io/experimentieren/';   // QR-Codes zeigen immer hierhin, auch beim Öffnen vom eigenen Rechner
const KLASSE = k => k ? 'Klasse ' + k : 'Weitere';
const BLANKO = [['leer', 'Klasse 7 bis 10'], ['leer/sie', 'ab Klasse 11']];
let klasse = null; try { klasse = +(localStorage.getItem('experimentieren.klasse') ?? NaN); } catch { /* egal */ }
function start(fehlt){
  E = Z = null; app.className = 'start';
  const ks = [...new Set(EXPERIMENT_LISTE.map(e => e.klasse))].sort((a, b) => (a || 99) - (b || 99)); if(!ks.includes(klasse)) klasse = ks[0];
  const liste = EXPERIMENT_LISTE.filter(e => e.klasse === klasse), themen = [...new Set(liste.map(e => e.thema))];
  const kachel = (link, bild, text) => `<div class="kachel"><a href="#${link}">${icon(bild)}<span>${text}</span></a><a class="rund" href="#qr/${link}" aria-label="QR-Code">${icon('qr')}</a></div>`;
  app.innerHTML = `<main><h1>Erst denken, dann bauen</h1>${fehlt ? '<p class="rueck">Experiment nicht gefunden</p>' : ''}
    <section class="kacheln">${BLANKO.map(([l, t]) => kachel(l, 'stift', `Blanko<small>${t}</small>`)).join('')}</section>
    <div class="segment">${ks.map(k => `<button data-klasse="${k}" aria-pressed="${k === klasse}">${KLASSE(k)}</button>`).join('')}</div>
    <div class="themen">${themen.map(t => `<section><h2>${icon(THEMEN[t] || 'messen')}${esc(t)}</h2>${liste.filter(e => e.thema === t).map(e => kachel(e.id, 'weiter', esc(e.titel))).join('')}</section>`).join('')}</div></main>`;
  $$('[data-klasse]').forEach(b => b.onclick = () => { klasse = +b.dataset.klasse; try { localStorage.setItem('experimentieren.klasse', klasse); } catch { /* egal */ } start(); });
}
async function qrSeite(ziel){
  E = Z = null; app.className = 'qrseite';
  const id = (ziel || '').split('/')[0], d = await lade(id || EXPERIMENT_LISTE[0].id) || LEER;
  const arten = d.frei ? BLANKO : [[d.id, 'Gruppe wählt'], ...d.fragen.map(f => [`${d.id}/${f.id}`, d.groessen.find(g => g.id === f.id).name])];
  let jetzt = arten.some(a => a[0] === ziel) ? ziel : arten[0][0];
  const ks = [...new Set(EXPERIMENT_LISTE.map(e => e.klasse))], o = (i, t) => `<option value="${i}"${i === d.id ? ' selected' : ''}>${esc(t)}</option>`;
  const male = () => {
    const link = ONLINE + '#' + jetzt;
    app.innerHTML = `<header><a class="rund" href="#" aria-label="Zurück">${icon('zurueck')}</a><select aria-label="Experiment">${o('leer', 'Blanko')}${ks.map(k => `<optgroup label="${KLASSE(k)}">${EXPERIMENT_LISTE.filter(e => e.klasse === k).map(e => o(e.id, e.titel)).join('')}</optgroup>`).join('')}</select><span class="rund"></span></header><main><div class="segment">${arten.map(([i, f]) => `<button data-q="${i}" aria-pressed="${i === jetzt}">${esc(f)}</button>`).join('')}</div><div class="qr" role="img" aria-label="QR-Code">${qrSvg(link)}</div><p class="link">${esc(link)}</p></main>`;
    $$('[data-q]').forEach(b => b.onclick = () => { jetzt = b.dataset.q; male(); });
    $('select').onchange = e => { location.hash = 'qr/' + e.target.value; };
  };
  male();
}
const geladen = {};
function lade(id){
  if(id === 'leer') return Promise.resolve(LEER);
  if(geladen[id]) return Promise.resolve(geladen[id]);
  if(!EXPERIMENT_LISTE.some(e => e.id === id)) return Promise.resolve(null);
  return new Promise(gut => {
    const s = document.createElement('script'); s.src = `experimente/${id}.js`;
    s.onload = () => gut(geladen[id] = window.EXPERIMENT); s.onerror = () => gut(null);
    document.head.append(s);
  });
}
async function weg(){
  if(dlg.open){ dlg.onclose = null; dlg.className = ''; dlg.close(); }
  const [id, f, ...rest] = location.hash.slice(1).split('/');
  if(!id) return start();
  if(id === 'qr') return qrSeite([f, ...rest].filter(Boolean).join('/'));
  const d = await lade(id);
  if(!d) return start(true);
  E = d; sie = d.frei && f === 'sie'; vorgabe = d.fragen.some(q => q.id === f) ? f : ''; wahl = null;
  const alt = speicher.lies(schluessel()), gleich = speicher.sitzung(schluessel());
  const neu = () => { Z = frisch(); sichern(); zeichne(); };
  if(!alt || alt.v !== 1) return neu();
  Z = alt; Z.schritt = Math.min(Z.schritt, erreichbar()); zeichne();
  // Neu geladen: still weiter. Neu gescannt (Schultablet, evtl. andere Gruppe): fragen.
  if(!gleich && (Z.schritt > 1 || (Z.frage && !vorgabe) || beschrieben(Z.eigen?.messen.hand) || beschrieben(Z.eigen?.aendern.hand))) frag('Hier wurde schon gearbeitet.', 'Neu anfangen', 'Weitermachen', neu);
}
speicher.putzen();
addEventListener('hashchange', weg);
weg();
