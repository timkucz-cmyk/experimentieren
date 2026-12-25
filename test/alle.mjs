/* Jedes Experiment, jede Frage einmal komplett: node test/alle.mjs [id,id …]   (lokaler Server; BILDER=Ordner) */
import assert from 'node:assert';
import { createRequire } from 'node:module';
import { URL0, seite, de, pruefeDiagramm, fuell, kontext, ende, roh, warte } from './browser.mjs';
const M = createRequire(import.meta.url)('./modelle.cjs'), GR = [[820, 1180], [1180, 820], [1024, 698]];
const rausch = [.4, -.3, .1, -.4, .2, .3, -.1, 0, -.2];

async function einer(id, k){
  const [b, h] = GR[k % 3], ctx = await kontext(), S = await seite(b, h, k % 4 === 3, ctx), mo = M[id];
  await S.lade(URL0 + '#' + id);
  const E = JSON.parse(await S.js('JSON.stringify(EXPERIMENT)')); assert.equal(await S.js(`document.querySelectorAll('[data-f]').length`), E.fragen.length);
  await S.tipp(`[data-f=${E.fragen[0].id}]`); await S.bild(`${id}_1`);
  // Beschriftungen dürfen nicht aus dem Bild ragen oder sich überdecken
  const eng = await S.js(`(()=>{const s=document.querySelector('.bild svg').getBoundingClientRect(),t=[...document.querySelectorAll('.bild text')].map(e=>[e.textContent,e.getBoundingClientRect()]),aus=[];t.forEach(([n,r],i)=>{if(r.left<s.left-1||r.right>s.right+1||r.top<s.top-1||r.bottom>s.bottom+1)aus.push(n+' ragt raus');t.slice(i+1).forEach(([m,q])=>{if(r.left<q.right-2&&q.left<r.right-2&&r.top<q.bottom-6&&q.top<r.bottom-6)aus.push(n+' über '+m)})});return aus})()`);
  if(eng.length) console.log('  Bild', id, eng.join('; '));
  for(const [fi, q] of E.fragen.entries()){
    await S.lade(URL0 + `#${id}/${q.id}`); await S.tipp('[data-weiter]');
    const leg = async (g, feld) => { await S.tipp(`[data-karte=${g}]`); await S.tipp(`[data-hier=${feld}]`); };
    if(fi === 0){ // Messgröße und veränderte Größe vertauscht
      for(const g of E.groessen) await leg(g.id, g.id === E.messgroesse ? 'aendern' : g.id === q.id ? 'messen' : 'konstant');
      await S.tipp('[data-pruefe]'); assert.match(await S.text('.rueck'), /direkt einstellen/); assert(await S.zu('[data-geh="3"]'));
      await S.ziehKarte(E.messgroesse, 'messen'); await S.ziehKarte(q.id, 'aendern');
    } else for(const g of E.groessen) await leg(g.id, g.id === E.messgroesse ? 'messen' : g.id === q.id ? 'aendern' : 'konstant');
    await S.tipp('[data-pruefe]'); assert.match(await S.text('.rueck'), /Passt/); if(fi === 0) await S.bild(`${id}_2`);
    await S.tipp('[data-weiter]'); await S.tipp('[data-w=groesser]'); if(fi === 0) await S.bild(`${id}_3`); await S.tipp('[data-weiter]');
    assert.equal(await S.text('.achtung'), E.sicherheit ?? null, 'Sicherheit vor der Freigabe'); assert(await S.zu('[data-fertig]') && !await S.da('.gruen'));
    for(const g of E.groessen) if(g.id !== q.id && g.id !== E.messgroesse) await S.schreib(`[data-g=${g.id}]`, g.text ? 'gleich' : String(mo.fest[g.id]).replace('.', ','));
    if(fi === 0) await S.bild(`${id}_4a`); await S.tipp('[data-fertig]'); assert(await S.da('.gruen'), 'Hinweis: ' + await S.text('.rueck')); assert.equal(await S.text('.achtung'), E.sicherheit ?? null); if(fi === 0) await S.bild(`${id}_4b`);
    await S.tipp('[data-weiter]');
    const n = E.messung.teiler?.start || 1, xs = mo.x[q.id], daten = [];
    for(let i = 0; i < xs.length; i++){
      if(!await S.da(`[data-i="${i}"]`)) await S.tipp('[data-mehr]');
      const w = [0, 1].map(j => { const v = mo.y({ ...mo.fest, [q.id]: xs[i] }) * n + rausch[(3 * i + j) % 9] * E.messung.ablesung; return Math.max(0, mo.ganz ? Math.round(v) : +v.toFixed(2)); });
      daten.push([xs[i], w]); await fuell(S, i, String(xs[i]).replace('.', ','), w.map(v => de(v, 2)));
    }
    await pruefeDiagramm(S, daten, n, E.messung.stellen); assert.equal(await S.text('.hinweis'), '', 'Fehlhinweis bei ' + q.id); if(fi === 0) await S.bild(`${id}_5`);
    const alt = de(daten[2][1][0], 2); await S.schreib('[data-i="2"][data-k="0"]', de(daten[2][1][0] * 1.5 + 5 * E.messung.ablesung, 2)); assert.match(await S.text('.hinweis'), /nachmessen/); await S.schreib('[data-i="2"][data-k="0"]', alt);
    await S.neuLaden(); await pruefeDiagramm(S, daten, n, E.messung.stellen); await S.tipp('[data-weiter]');
    await S.tipp('[data-u=ja]'); const ys = daten.map(d => d[1][0]), rauf = ys.at(-1) > ys[0] + 3 * E.messung.ablesung; if(rauf) assert(!await S.da('main .rueck'), 'Widerspruch zu Unrecht');
    if(fi === 0) await S.bild(`${id}_6`);
    if(fi === 0){ await S.tipp('[data-geh="5"]'); await S.tipp('[data-hilfe]'); await S.bild(`${id}_7`); await S.tipp('dialog button'); }
  }
  await roh('Target.disposeBrowserContext', { browserContextId: ctx });
}
const L = (await import('node:fs')).readFileSync(new URL('../experimente/liste.js', import.meta.url), 'utf8').match(/id: '[^']+'/g).map(t => t.slice(5, -1));
await ende(L.map((id, k) => [id, () => einer(id, k)]));
