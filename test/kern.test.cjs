/* node test/kern.test.cjs – prüft Rechenkern, Sortierhinweise und Ausreißer-Erkennung mit simulierten Pendeln */
const K = require('../kern.js'), assert = require('node:assert');
const nah = (a, b, e = 1e-9) => assert(Math.abs(a - b) < e, `${a} ≠ ${b}`);
nah(K.zahl('1,5'), 1.5); nah(K.zahl(' 2. '), 2); nah(K.zahl(',5'), .5); nah(K.zahl('−3'), -3);
assert(K.zahl('') === null); for(const s of ['1,2,3', 'a', '1.234,5', '-', ',']) assert(Number.isNaN(K.zahl(s)), s);

// Sortierung: alle 3^4 Belegungen × 3 Fragen; genau eine ist richtig, jede falsche bekommt einen Hinweis
const G = ['masse', 'periodendauer', 'auslenkung', 'laenge'].map(id => ({ id, name: id })), F = ['aendern', 'messen', 'konstant'], arten = {};
for(const v of ['laenge', 'masse', 'auslenkung']){
  let gut = 0;
  for(let k = 0; k < 81; k++){
    const zu = {}; let r = k; G.forEach(g => { zu[g.id] = F[r % 3]; r = Math.floor(r / 3); });
    const e = K.sortierung(G, zu, { aendern: v, messen: 'periodendauer' });
    if(e.ok) gut++; else { assert(e.text && e.falsch.length); arten[e.art] = (arten[e.art] || 0) + 1; }
  }
  assert.equal(gut, 1);
}
console.log('Hinweisarten', arten);

// Anpassung: exakte Parabel, Vergleich mit bekannter Lösung
const a = K.anpassung([0, 1, 2, 3, 4].map(x => [1, x, x * x]), [0, 1, 2, 3, 4].map(x => 2 - x + .5 * x * x));
nah(a.b[0], 2, 1e-8); nah(a.b[1], -1, 1e-8); nah(a.b[2], .5, 1e-8);
const ax = K.achse([20, 100]); assert.deepEqual(ax.marken, [0, 20, 40, 60, 80, 100]);
assert.deepEqual(K.achse([.9, 2.01]).marken, [0, .5, 1, 1.5, 2, 2.5]);
assert.deepEqual(K.achse([-5, 5]).marken, [-6, -4, -2, 0, 2, 4, 6]);

// Simulation
let s = 7; const z01 = () => (s = (s * 16807) % 2147483647) / 2147483647;
const gauss = () => Math.sqrt(-2 * Math.log(z01())) * Math.cos(2 * Math.PI * z01());
const T = (l, w = 5) => 2 * Math.PI * Math.sqrt(l / 981) * (1 + (w * Math.PI / 180) ** 2 / 16 + 11 * (w * Math.PI / 180) ** 4 / 3072);
const FAELLE = { laenge: [20, 30, 40, 50, 60, 70, 80, 90], masse: [50, 100, 150, 200, 250, 300, 350, 400], auslenkung: [3, 5, 8, 10, 12, 15, 18, 20] };
const N = 1500;
for(const [art, werte] of Object.entries(FAELLE)) for(const anz of [4, 5, 6, 8]) for(const wdh of [1, 3]){
  const opt = { n: 10, ablesung: .2 }; let falsch = 0, treffer = 0, daneben = 0; const tend = {};
  for(let k = 0; k < N; k++){
    const xs = werte.slice(0, anz), mess = (x, extra = 0) => {
      const l = (art === 'laenge' ? x : 60) + .3 * gauss(), t = T(l, art === 'auslenkung' ? x : 5);
      return Array.from({ length: 3 }, (_, i) => i < wdh ? ((10 + extra) * t + .1 * gauss()).toFixed(2).replace('.', ',') : '');
    };
    const zeilen = xs.map(x => ({ x: String(x), m: mess(x) }));
    if(K.auffaellig(zeilen, opt).length) falsch++;
    const t = K.tendenz(K.punkte(zeilen, opt), opt); tend[t] = (tend[t] || 0) + 1;
    const i = Math.floor(z01() * anz); zeilen[i].m = mess(xs[i], z01() < .5 ? 1 : -1);   // um 1 verzählt
    const h = K.auffaellig(zeilen, opt); if(h.some(q => q.i === i)) treffer++; else if(h.length) daneben++;
  }
  const p = v => (100 * v / N).toFixed(1) + ' %';
  console.log(art.padEnd(10), anz, 'Punkte', wdh + '×', '| Fehlalarm', p(falsch), '| verzählt erkannt', p(treffer), 'falscher Punkt', p(daneben), '| Tendenz', JSON.stringify(tend));
}
// eine von zwei Wiederholungen verzählt: immer erkannt
assert.equal(K.auffaellig([{ x: '50', m: ['14,2', '12,8', ''] }], { n: 10, ablesung: .2 })[0].art, 'streuung');
// bestätigte Zeile schweigt, geänderte meldet sich wieder
const z = { x: '50', m: ['14,2', '12,8', ''] }; z.ok = K.marke(z); assert.equal(K.auffaellig([z], { n: 10, ablesung: .2 }).length, 0);
z.m[1] = '12,9'; assert.equal(K.auffaellig([z], { n: 10, ablesung: .2 }).length, 1);
// eigenes Experiment ohne Unsicherheit: andere Verläufe ohne Fehlalarm
for(const [n, f] of Object.entries({ gerade: x => 3 * x, kehrwert: x => 100 / x, exp: x => 80 * Math.exp(-x / 5), wurzel: Math.sqrt, konst: () => 7, parabel: x => x * x })){
  const zz = [1, 2, 3, 4, 5, 6, 8, 10].map(x => ({ x: String(x), m: [f(x).toFixed(2), '', ''] }));
  console.log('eigene', n, JSON.stringify(K.auffaellig(zz, {})), K.tendenz(K.punkte(zz, {}), {}));
}
assert.equal(K.skizzenTendenz([[0, .1], [1, .9]]), 'groesser'); assert.equal(K.skizzenTendenz([[0, .5], [1, .52]]), 'gleich'); assert.equal(K.skizzenTendenz([[0, .1], [.5, .9], [1, .1]]), null);
assert(K.widerspruch('ja', 'gleich', 'groesser') && K.widerspruch('nein', 'gleich', 'gleich') && !K.widerspruch('unklar', 'gleich', 'groesser') && !K.widerspruch('ja', null, 'gleich'));
console.log('alles bestanden');
