/* Rechnen und Prüfen, ohne Oberfläche. Läuft im Browser (window.KERN) und in Node (test/). */
(function(wurzel){
  'use strict';

  /* "1,5" oder "1.5" → 1.5; leer → null; sonst NaN */
  function zahl(s){
    s = String(s ?? '').trim().replace('−', '-');
    if(!s) return null;
    return /^-?(\d+([.,]\d*)?|[.,]\d+)$/.test(s) ? parseFloat(s.replace(',', '.')) : NaN;
  }
  const mittel = a => a.reduce((s, v) => s + v, 0) / a.length;
  const median = a => { const b = [...a].sort((x, y) => x - y), h = b.length >> 1; return b.length % 2 ? b[h] : (b[h - 1] + b[h]) / 2; };

  /* ---------- Sortieren ---------- */
  /* zu: {id: 'aendern'|'messen'|'konstant'}, rollen: {aendern: id, messen: id} */
  /* sie: Anrede ab Klasse 11, mehr: weitere Messgrößen erlaubt */
  function sortierung(groessen, zu, rollen, sie, mehr){
    const soll = id => id === rollen.aendern ? 'aendern' : id === rollen.messen ? 'messen' : 'konstant';
    const falsch = groessen.filter(g => zu[g.id] !== soll(g.id) && !(mehr && soll(g.id) === 'konstant' && zu[g.id] === 'messen')).map(g => g.id);
    const in_ = feld => groessen.filter(g => zu[g.id] === feld);
    if(!falsch.length) return in_('konstant').length ? { ok: true, falsch } : { ok: false, falsch, art: 'nichtskonstant', text: 'Was könnte das Ergebnis noch beeinflussen?' };
    const mg = groessen.find(g => g.id === rollen.messen);
    let art, text;
    if(zu[mg.id] === 'aendern'){ art = 'ergebnis-einstellen'; text = mg.hinweis?.aendern || `${sie ? 'Können Sie' : 'Könnt ihr'} „${mg.name}“ direkt einstellen?`; }
    else if(in_('aendern').length > 1){ art = 'mehrere-aendern'; text = 'Mehrere Größen verändert: Woran liegt es dann?'; }
    else if(zu[mg.id] === 'konstant'){ art = 'ergebnis-konstant'; text = `Was ${sie ? 'wollen Sie' : 'wollt ihr'} am Ende wissen?`; }
    else if(!mehr && in_('messen').length > 1){ art = 'mehrere-messen'; text = 'Welche Größe ist das Ergebnis?'; }
    else { art = 'frage'; text = sie ? 'Lesen Sie Ihre Frage noch einmal.' : 'Lest eure Frage noch einmal.'; }
    return { ok: false, falsch, art, text };
  }

  /* ---------- Tabelle → Messpunkte ---------- */
  /* zeilen: [{x:'', m:['','','']}], opt: {n, ablesung}. u = halbe Länge des Fehlerbalkens */
  function punkte(zeilen, opt){
    const n = opt.n || 1, grund = (opt.ablesung || 0) / n, aus = [];
    zeilen.forEach((z, i) => {
      const x = zahl(z.x), w = z.m.map(zahl).filter(v => v !== null && !Number.isNaN(v));
      if(x === null || Number.isNaN(x) || !w.length) return;
      aus.push({ i, x, w, y: mittel(w) / n, u: Math.max(grund, (Math.max(...w) - Math.min(...w)) / 2 / n) });
    });
    return aus;
  }

  /* Kleinste Quadrate über Normalgleichungen; liefert Koeffizienten und Inverse */
  function anpassung(X, y){
    const p = X[0].length, A = [];
    for(let i = 0; i < p; i++){
      A.push([]);
      for(let j = 0; j < p; j++) A[i].push(X.reduce((s, r) => s + r[i] * r[j], 0));
      for(let j = 0; j < p; j++) A[i].push(i === j ? 1 : 0);
    }
    for(let i = 0; i < p; i++){
      let k = i;
      for(let r = i + 1; r < p; r++) if(Math.abs(A[r][i]) > Math.abs(A[k][i])) k = r;
      if(Math.abs(A[k][i]) < 1e-9) return null;
      [A[i], A[k]] = [A[k], A[i]];
      const d = A[i][i]; A[i] = A[i].map(v => v / d);
      for(let r = 0; r < p; r++) if(r !== i){ const f = A[r][i]; A[r] = A[r].map((v, c) => v - f * A[i][c]); }
    }
    const inv = A.map(r => r.slice(p));
    const Xy = Array.from({ length: p }, (_, i) => X.reduce((s, r, k) => s + r[i] * y[k], 0));
    const b = inv.map(r => r.reduce((s, v, j) => s + v * Xy[j], 0));
    const rest = X.reduce((s, r, k) => s + (y[k] - r.reduce((t, v, j) => t + v * b[j], 0)) ** 2, 0);
    return { b, inv, s: X.length > p ? Math.sqrt(rest / (X.length - p)) : 0 };
  }

  /* ---------- Hinweise „nachmessen?“ ---------- */
  /* Wiederholungen passen nicht zusammen. Ohne bekannte Unsicherheit: Vergleich mit den anderen Zeilen. */
  function streuung(ps, opt){
    const spanne = p => Math.max(...p.w) - Math.min(...p.w);
    return ps.filter(p => {
      if(p.w.length < 2) return false;
      if(opt.ablesung) return spanne(p) > 2.5 * opt.ablesung;
      const andere = ps.filter(q => q !== p && q.w.length > 1).map(spanne);
      return andere.length > 1 && spanne(p) > 4 * median(andere) && spanne(p) > 0.1 * Math.abs(mittel(p.w));
    }).map(p => p.i);
  }

  /* Ein Punkt liegt neben dem Verlauf der übrigen: Durch alle Punkte passt keine glatte Kurve,
     durch alle außer einem schon. Formen: Gerade, Wurzel, Kehrwert, Quadrat, ab 6 Punkten auch
     Mischformen. Gemeldet wird höchstens einer; bei zwei ähnlich guten Kandidaten keiner. */
  function neben(ps, opt){
    if(ps.length < 4) return null;
    const ys = ps.map(p => p.y), xmax = Math.max(...ps.map(p => Math.abs(p.x))) || 1;
    const boden = opt.ablesung ? opt.ablesung / (opt.n || 1) : 0.03 * (Math.max(...ys) - Math.min(...ys)) || 1e-9;
    const pos = ps.every(p => p.x > 0), formen = [x => [1, x], x => [1, x * x]];
    if(pos) formen.push(x => [1, Math.sqrt(x)], x => [1, 0.1 / x]);
    if(ps.length > 5){ formen.push(x => [1, x, x * x]); if(pos) formen.push(x => [1, Math.sqrt(x), x], x => [1, x, 0.1 / x]); }
    const passt = (qs, f) => anpassung(qs.map(q => f(q.x / xmax)), qs.map(q => q.y));
    const kandidaten = [];
    for(const p of ps){
      const andere = ps.filter(q => q !== p);
      let r = Infinity, s = Infinity;
      for(const f of formen){
        const ganz = passt(ps, f), a = passt(andere, f);
        if(!ganz || !a) continue;
        if(ganz.s < 1.5 * boden) return null;
        if(a.s > 1.5 * boden) continue;
        const v = f(p.x / xmax), h = v.reduce((t, vi, i) => t + vi * a.inv[i].reduce((w, c, j) => w + c * v[j], 0), 0);
        r = Math.min(r, Math.abs(p.y - v.reduce((t, vi, i) => t + vi * a.b[i], 0)) / (boden * Math.sqrt(1 + h)));
        s = Math.min(s, a.s);
      }
      if(r < Infinity && r > 3) kandidaten.push({ p, s });
    }
    kandidaten.sort((a, b) => a.s - b.s);
    if(!kandidaten.length || (kandidaten[1] && kandidaten[1].s < 2 * kandidaten[0].s + 0.3 * boden)) return null;
    return kandidaten[0].p.i;
  }

  const marke = z => JSON.stringify([z.x, z.m]);

  /* Liste {i, art}; art: 'streuung' | 'neben'. Von der Gruppe bestätigte Zeilen (z.ok) entfallen. */
  function auffaellig(zeilen, opt){
    const ps = punkte(zeilen, opt), aus = streuung(ps, opt).map(i => ({ i, art: 'streuung' }));
    if(!aus.length && opt.verlauf !== false){ const i = neben(ps, opt); if(i !== null) aus.push({ i, art: 'neben' }); }
    return aus.filter(a => zeilen[a.i].ok !== marke(zeilen[a.i]));
  }

  /* ---------- Tendenz der Messwerte: 'groesser' | 'kleiner' | 'gleich' | null (unklar) ---------- */
  function tendenz(ps, opt){
    const xs = ps.map(p => p.x), ys = ps.map(p => p.y), sp = Math.max(...xs) - Math.min(...xs);
    if(ps.length < 3 || !(sp > 0)) return null;
    const x0 = Math.min(...xs), a = anpassung(xs.map(x => [1, (x - x0) / sp]), ys);
    if(!a) return null;
    const u = opt.ablesung ? opt.ablesung / (opt.n || 1) : 0.02 * Math.abs(mittel(ys));
    const delta = a.b[1], fehler = Math.max(a.s, u / 2) * Math.sqrt(a.inv[1][1]);
    if(Math.abs(delta) > 3 * fehler && Math.abs(delta) > 3 * u) return delta > 0 ? 'groesser' : 'kleiner';
    return Math.abs(delta) <= 2 * u && Math.max(...ys) - Math.min(...ys) <= 5 * u ? 'gleich' : null;
  }

  /* Skizze: [[x,y],…] in 0…1, y nach oben. Nur eindeutige Verläufe. */
  function skizzenTendenz(s){
    if(!s || s.length < 2) return null;
    const y = s.map(p => p[1]), d = y[y.length - 1] - y[0], hub = Math.max(...y) - Math.min(...y);
    if(hub < 0.12) return 'gleich';
    return Math.abs(d) > 0.8 * hub ? (d > 0 ? 'groesser' : 'kleiner') : null;
  }

  /* true: Urteil der Gruppe passt nicht zu ihren eigenen Messwerten → noch einmal hinsehen */
  function widerspruch(urteil, vermutung, gemessen){
    if(!vermutung || !gemessen) return false;
    return urteil === 'ja' ? vermutung !== gemessen : urteil === 'nein' ? vermutung === gemessen : false;
  }

  /* ---------- Achsen ---------- */
  function achse(werte, teile, frei){
    const w = frei && werte.length ? werte : [0, ...werte]; let min = Math.min(...w), max = Math.max(...w);
    if(min === max) max = min + 1;
    const roh = (max - min) / (teile || 5), z = 10 ** Math.floor(Math.log10(roh)), m = roh / z;
    const schritt = (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * z;
    const a = Math.floor(min / schritt + 1e-9), e = Math.ceil(max / schritt - 1e-9), marken = [];
    for(let k = a; k <= e; k++) marken.push(+(k * schritt).toPrecision(12));
    return { min: marken[0], max: marken[marken.length - 1], marken };
  }

  const KERN = { zahl, mittel, median, sortierung, punkte, anpassung, streuung, neben, auffaellig, marke, tendenz, skizzenTendenz, widerspruch, achse };
  if(typeof module !== 'undefined' && module.exports) module.exports = KERN; else wurzel.KERN = KERN;
})(typeof window !== 'undefined' ? window : globalThis);
