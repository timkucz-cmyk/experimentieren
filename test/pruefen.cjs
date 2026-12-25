/* Prüft Experimentdateien:  node test/pruefen.cjs [id …]   ohne id: alle aus liste.js
   Struktur, Bild, Bereiche, Sortierungen und – wenn in modelle.cjs vorhanden – simulierte Messreihen. */
const fs = require('fs'), path = require('path'), vm = require('vm'), K = require('../kern.js'), M = require('./modelle.cjs');
const ORD = path.join(__dirname, '..', 'experimente');
const lade = (datei, name) => { const w = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(ORD, datei), 'utf8'), w); return w.window[name]; };
const z = {}; vm.runInNewContext(fs.readFileSync(path.join(ORD, '..', 'zeichen.js'), 'utf8') + ';this.P=PFADE;this.T=THEMEN', z);
const LISTE = lade('liste.js', 'EXPERIMENT_LISTE'), ids = process.argv.slice(2).length ? process.argv.slice(2) : LISTE.map(e => e.id);
const LANG = { id: 1, titel: 1, bild: 1, groessen: 1, messgroesse: 1, fragen: 1, messung: 1, mindestpunkte: 1, sicherheit: 1, tipps: 1 };
let s = 11; const zuf = () => (s = (s * 16807) % 2147483647) / 2147483647, gauss = () => Math.sqrt(-2 * Math.log(zuf())) * Math.cos(2 * Math.PI * zuf());
let schlecht = 0;

for(const id of ids){
  const f = [], w = [], muss = (b, t) => { if(!b) f.push(t); return b; }, soll = (b, t) => { if(!b) w.push(t); };
  let E; try { E = lade(id + '.js', 'EXPERIMENT'); } catch(e){ f.push(e.code === 'ENOENT' ? 'Datei fehlt' : 'JavaScript-Fehler: ' + e.message); }
  if(E && muss(Array.isArray(E.groessen) && Array.isArray(E.fragen) && E.messung && typeof E.bild === 'string' && Array.isArray(E.tipps), 'groessen, fragen, messung, bild oder tipps fehlt')){
    muss(/^[a-z0-9-]+$/.test(id) && E.id === id, 'id muss dem Dateinamen entsprechen (a–z, 0–9, -)');
    for(const k in E) muss(LANG[k], 'unbekanntes Feld: ' + k);
    const l = LISTE.find(e => e.id === id);
    if(id !== 'vorlage' && muss(l, 'fehlt in liste.js')){ muss(l.titel === E.titel, 'Titel in liste.js ist anders'); muss(Number.isInteger(l.klasse) && l.thema, 'klasse oder thema fehlt in liste.js'); soll(z.T[l.thema], `Thema „${l.thema}“ ohne Icon (THEMEN in zeichen.js)`); }
    const gs = E.groessen, g = i => gs.find(q => q.id === i), mg = g(E.messgroesse);
    muss(new Set(gs.map(q => q.id)).size === gs.length, 'Größen-id doppelt'); muss(gs.length > 2, 'mindestens 3 Größen'); soll(gs.length < 6, 'mehr als 5 Größen');
    muss(mg, 'messgroesse gibt es nicht'); muss(!E.fragen.some(q => q.id === E.messgroesse), 'Messgröße kann nicht Frage sein');
    for(const q of gs){
      muss(q.name && ['der', 'die', 'das'].includes(q.artikel) && typeof q.einheit === 'string', `${q.id}: name, artikel oder einheit fehlt`);
      muss(z.P[q.icon] || /^</.test(q.icon || ''), `${q.id}: Icon „${q.icon}“ gibt es nicht`); soll((q.name || '').length < 27, `${q.id}: Name lang`);
      if(q !== mg && !q.text) for(const b of ['bereich', 'bereichVariiert']) if(q[b] || b === 'bereich') muss(q[b]?.length === 2 && q[b][0] < q[b][1] && q[b + 'Text'], `${q.id}: ${b} oder ${b}Text fehlt`);
    }
    muss(E.fragen.length, 'keine Frage');
    for(const q of E.fragen){
      if(!muss(g(q.id), `Frage „${q.id}“: Größe gibt es nicht`)) continue;
      muss(!g(q.id).text, `Frage „${q.id}“: Größe ist nur Text`); muss(/\?$/.test(q.text || ''), `Frage „${q.id}“: Fragezeichen fehlt`); soll((q.text || '').length < 76, `Frage „${q.id}“ lang`);
      muss(E.bild.includes(`data-g="${q.id}"`), `Bild: data-g="${q.id}" fehlt`);
      if(!mg) continue;
      let gut = 0; const F = ['aendern', 'messen', 'konstant'];
      for(let k = 0; k < 3 ** gs.length; k++){ const zu = {}; let r = k; gs.forEach(x => { zu[x.id] = F[r % 3]; r = Math.floor(r / 3); }); const e = K.sortierung(gs, zu, { aendern: q.id, messen: mg.id }); if(e.ok) gut++; else if(!e.text) f.push('Sortierung ohne Hinweis'); }
      muss(gut === 1, `Frage „${q.id}“: ${gut} richtige Sortierungen`);
    }
    for(const m of E.bild.matchAll(/data-g="([^"]*)"/g)) muss(g(m[1]), `Bild: data-g="${m[1]}" ist keine Größe`);
    muss((E.bild.match(/<g[ >]/g) || []).length === (E.bild.match(/<\/g>/g) || []).length, 'Bild: <g> nicht geschlossen'); muss(!/<script|on\w+=|style=|href=/.test(E.bild), 'Bild: script, style oder Link nicht erlaubt');
    muss(!(E.messung.ablesung <= 0), 'ablesung muss größer als 0 sein'); if(E.messung.teiler) muss(E.messung.teiler.wahl?.includes(E.messung.teiler.start) && E.messung.eingabe, 'teiler: wahl, start oder eingabe fehlt');
    muss(E.mindestpunkte >= 3, 'mindestpunkte ab 3'); soll(!E.sicherheit || E.sicherheit.length < 66, 'Sicherheitshinweis lang');
    soll(E.tipps.length < 4, 'mehr als 3 Tipps'); for(const t of E.tipps){ muss(t.text && (z.P[t.bild] || /^</.test(t.bild || '')), 'Tipp: text oder bild fehlt'); soll((t.text || '').length < 62, 'Tipp lang: ' + t.text); }
    if(/[^.\d]\d+\.\d+/.test([E.titel, ...E.fragen.map(q => q.text), ...E.tipps.map(t => t.text)].join(' '))) w.push('Dezimalpunkt im Text');
    // simulierte Messreihen: Fehlhinweise, Bereiche, Lesbarkeit
    const mo = M[id], zeig = [];
    if(!mo){ if(id !== 'vorlage') w.push('kein Modell in modelle.cjs: Messreihen nicht simuliert'); }
    else if(!f.length) for(const q of E.fragen){
      const xs = mo.x[q.id], n = E.messung.teiler?.start || 1, opt = { n, ablesung: E.messung.ablesung, verlauf: q.verlauf ?? E.messung.verlauf }, gq = g(q.id), b = gq.bereichVariiert || gq.bereich;
      if(!muss(xs, `Modell: ${q.id} fehlt`)) continue; muss(xs.length >= E.mindestpunkte && xs.every(x => x >= b[0] && x <= b[1]), `Modell: ${q.id} außerhalb des Bereichs`);
      for(const h of gs) if(h !== mg && h !== gq && !h.text) muss(mo.fest[h.id] >= h.bereich[0] && mo.fest[h.id] <= h.bereich[1], `Modell: ${h.id} außerhalb des Bereichs`);
      const y = x => mo.y({ ...mo.fest, [q.id]: x }), ys = xs.map(y); muss(ys.every(v => Number.isFinite(v) && v >= 0), 'Modell: Wert nicht endlich');
      let fa = 0, er = 0; const tn = {}, N = 600;
      for(let k = 0; k < N; k++){
        const mess = v => Array.from({ length: 3 }, () => { let t = v * n + opt.ablesung / 2 * gauss(); if(mo.ganz) t = Math.max(0, Math.round(t)); return String(+t.toFixed(3)); });
        const zl = xs.map((x, i) => ({ x: String(x), m: mess(ys[i]) })); if(K.auffaellig(zl, opt).length) fa++;
        const t = K.tendenz(K.punkte(zl, opt), opt); tn[t] = (tn[t] || 0) + 1;
        const i = Math.floor(zuf() * xs.length); zl[i].m[0] = String(+(ys[i] * n * 1.3 + 4 * opt.ablesung).toFixed(3)); if(K.auffaellig(zl, opt).some(a => a.i === i)) er++;
      }
      const p = v => Math.round(100 * v / N), haupt = Object.entries(tn).sort((a, b) => b[1] - a[1])[0];
      soll(fa / N < .04, `${q.id}: ${p(fa)} % Fehlhinweise „nachmessen?“ (verlauf: false?)`); zeig.push(`${q.id}: ${haupt[0]} ${p(haupt[1])} %, Fehlhinweis ${p(fa)} %, Ausreißer ${p(er)} %`);
      const steigt = Math.max(...ys) - Math.min(...ys) < 1e-9 ? 'gleich' : ys.at(-1) > ys[0] ? 'groesser' : 'kleiner'; const falsch = Object.entries(tn).filter(([t]) => t !== 'null' && t !== steigt).reduce((a, [, v]) => a + v, 0);
      const auf = ys.slice(1).map((v, i) => Math.sign(+(v - ys[i]).toFixed(9))), eindeutig = !(auf.includes(1) && auf.includes(-1));
      if(eindeutig && !(id === 'fadenpendel' && q.id === 'auslenkung')) soll(falsch / N < .02, `${q.id}: Tendenz ${p(falsch)} % falsch (${steigt})`);
    }
    if(process.env.ZEIG) zeig.forEach(t => console.log('        ', t));
  }
  if(f.length) schlecht++;
  console.log(f.length ? 'FEHLER' : 'ok    ', id); f.forEach(t => console.log('   ✗', t)); w.forEach(t => console.log('   !', t));
}
console.log(schlecht ? `${schlecht} mit Fehlern` : 'alle in Ordnung'); process.exit(schlecht ? 1 : 0);
