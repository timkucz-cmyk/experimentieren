/* Gemeinsames für durchlauf.mjs, alle.mjs, blanko.mjs: Chrome ohne Fenster, Touch, Stift, Layoutprüfung, Diagramm nachrechnen */
import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import assert from 'node:assert';
export const ONLINE = 'https://timkucz-cmyk.github.io/experimentieren/', URL0 = process.env.ADRESSE || 'http://localhost:8130/Experimentieren/'; const BILD = process.env.BILDER;
if(BILD) mkdirSync(BILD, { recursive: true });
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const prof = mkdtempSync(join(tmpdir(), 'exp-'));
const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', '--no-first-run', `--user-data-dir=${prof}`, 'about:blank']);
const wsUrl = await new Promise((gut, schlecht) => { let t = ''; chrome.stderr.on('data', d => { t += d; const m = t.match(/ws:\/\/\S+/); if(m) gut(m[0]); }); setTimeout(() => schlecht(new Error('Chrome startet nicht')), 20000); });
const ws = new WebSocket(wsUrl); await new Promise(g => ws.onopen = g);
let nr = 0; const offen = new Map(), fehler = [];
ws.onmessage = e => { const m = JSON.parse(e.data); if(m.id){ const [g, s] = offen.get(m.id); offen.delete(m.id); m.error ? s(new Error(m.error.message)) : g(m.result); }
  else if(m.method === 'Runtime.exceptionThrown') fehler.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
  else if(m.method === 'Log.entryAdded' && m.params.entry.level === 'error') fehler.push(m.params.entry.text + ' ' + (m.params.entry.url || '')); };
export const roh = (method, params = {}, sessionId) => new Promise((g, s) => { offen.set(++nr, [g, s]); ws.send(JSON.stringify({ id: nr, method, params, sessionId })); });
export const warte = ms => new Promise(g => setTimeout(g, ms));

export async function seite(b, h, dunkel, ctx){
  const { targetId } = await roh('Target.createTarget', { url: 'about:blank', browserContextId: ctx });
  const { sessionId } = await roh('Target.attachToTarget', { targetId, flatten: true });
  const c = (m, p) => roh(m, p, sessionId);
  await c('Page.enable'); await c('Runtime.enable'); await c('Log.enable');
  await c('Emulation.setDeviceMetricsOverride', { width: b, height: h, deviceScaleFactor: 1, mobile: true });
  await c('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  await c('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: dunkel ? 'dark' : 'light' }] });
  const js = async a => { const r = await c('Runtime.evaluate', { expression: a, returnByValue: true, awaitPromise: true }); if(r.exceptionDetails) throw new Error(a + ' → ' + r.exceptionDetails.exception?.description); return r.result.value; };
  const mitte = async sel => { const p = await js(`(()=>{const e=document.querySelector(${JSON.stringify(sel)});if(!e)return null;e.scrollIntoView({block:'nearest'});const r=e.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2,o=document.elementFromPoint(x,y);return{x,y,frei:!!o&&(e.contains(o)||o.contains(e)),b:r.width,h:r.height}})()`); assert(p, 'fehlt: ' + sel); assert(p.frei, 'verdeckt: ' + sel); return p; };
  const touch = (type, x, y) => c('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
  const S = { js, c, targetId,
    async tipp(sel){ for(let i = 0; i < 100 && !await S.da(sel); i++) await warte(50); const p = await mitte(sel); await touch('touchStart', p.x, p.y); await touch('touchEnd'); await warte(30); },
    async zieh(punkte){ await touch('touchStart', ...punkte[0]); for(const p of punkte.slice(1)) await touch('touchMove', ...p); await touch('touchEnd'); await warte(90); },
    async stift(punkte){ const m = (type, [x, y], buttons) => c('Input.dispatchMouseEvent', { type, x, y, button: 'left', buttons, pointerType: 'pen', force: .6, clickCount: 1 }); await m('mousePressed', punkte[0], 1); for(const p of punkte.slice(1)) await m('mouseMoved', p, 1); await m('mouseReleased', punkte.at(-1), 0); await warte(60); },
    kasten: sel => js(`(()=>{const r=document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect();return[r.x,r.y,r.width,r.height]})()`),
    async ziehKarte(id, feld){ const a = await mitte(`[data-karte=${id}]`), z = await mitte(`[data-hier="${feld}"]`); await S.zieh([[a.x, a.y], [a.x + 15, a.y + 15], [(a.x + z.x) / 2, (a.y + z.y) / 2], [z.x, z.y]]); },
    async schreib(sel, t){ await js(`(()=>{const e=document.querySelector(${JSON.stringify(sel)});e.focus();e.select()})()`); t ? await c('Input.insertText', { text: t }) : await js(`(()=>{const e=document.activeElement;e.value='';e.dispatchEvent(new Event('input',{bubbles:true}))})()`); },
    text: sel => js(`document.querySelector(${JSON.stringify(sel)})?.innerText??null`),
    da: sel => js(`!!document.querySelector(${JSON.stringify(sel)})`),
    zu: sel => js(`document.querySelector(${JSON.stringify(sel)}).disabled`),
    async lade(u){ await c('Page.navigate', { url: 'about:blank' }); await c('Page.navigate', { url: u }); await S.bereit(); },
    async neuLaden(){ await c('Page.reload'); await warte(150); await S.bereit(); },
    async bereit(){ for(let i = 0; i < 60; i++){ await warte(50); if(await js(`document.readyState==='complete'&&!!document.querySelector('#app main')`)) { await js('document.fonts.ready.then(()=>1)'); return; } } throw new Error('lädt nicht'); },
    async bild(n){ // Layout prüfen, Bild ablegen
      const q = await js(`(()=>{const w=innerWidth;return{breit:document.documentElement.scrollWidth-w,hoch:document.documentElement.scrollHeight-innerHeight,raus:[...document.querySelectorAll('#app button,#app input,#app h1,#app p,#app td,#app th,#app select,dialog[open] button')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.right>w+1||r.left<-1||(e.scrollWidth>e.clientWidth+2&&!e.matches('.unklar')))}).map(e=>(e.innerText||e.tagName).slice(0,30)),klein:[...document.querySelectorAll('#app button')].filter(e=>{const r=e.getBoundingClientRect();return r.height<44||r.width<44}).map(e=>e.innerText||e.ariaLabel)}})()`);
      if(b > 600 && (q.breit > 0 || q.raus.length || q.klein.length)) mangel.push([n, b, JSON.stringify(q)]);
      if(q.hoch > 0) rollt.push(`${n} ${b}×${h}: +${q.hoch}`);
      if(BILD){ const r = await c('Page.captureScreenshot', { format: 'jpeg', quality: 70 }); writeFileSync(join(BILD, `${b}_${n}.jpg`), Buffer.from(r.data, 'base64')); } } };
  return S;
}
export const mangel = [], rollt = [];
export const T = (l, w = 5) => 2 * Math.PI * Math.sqrt(l / 981) * (1 + (w * Math.PI / 180) ** 2 / 16);
export const de = (v, n = 1) => v.toFixed(n).replace('.', ',');

/* Diagramm unabhängig nachrechnen: Kreis-Pixel → Werte über die Achsenangaben, Vergleich mit eigener Mittelung */
export async function pruefeDiagramm(S, daten, n, stellen = 2){
  const d = await S.js(`(()=>{const s=document.querySelector('.diagramm');return{a:s.dataset.achsen.split(',').map(Number),k:[...s.querySelectorAll('.punkt')].map(c=>[+c.dataset.i,+c.getAttribute('cx'),+c.getAttribute('cy')]),y:[...document.querySelectorAll('td.y')].map(e=>e.innerText)}})()`);
  const [x0, x1, y0, y1, l, r, u, o] = d.a; assert.equal(d.k.length, daten.length);
  for(const [i, cx, cy] of d.k){
    const x = x0 + (cx - l) / (r - l) * (x1 - x0), y = y0 + (u - cy) / (u - o) * (y1 - y0), soll = daten[i][1].reduce((a, b) => a + b) / daten[i][1].length / n;
    assert(Math.abs(x - daten[i][0]) < (x1 - x0) * .002, `x ${x}`); assert(Math.abs(y - soll) < (y1 - y0) * .002, `y ${y} statt ${soll}`);
    if(d.y.length) assert(Math.abs(parseFloat(d.y[i].replace(',', '.').replace('−', '-')) - soll) <= .501 * 10 ** -stellen, `Tabelle ${d.y[i]} statt ${soll}`);
  }
}
export const fuell = async (S, i, x, ms) => { await S.schreib(`[data-i="${i}"][data-k="x"]`, x); for(let k = 0; k < ms.length; k++) await S.schreib(`[data-i="${i}"][data-k="${k}"]`, ms[k]); };

export async function kontext(){ return (await roh('Target.createBrowserContext')).browserContextId; }
export async function ende(laeufe){
  let kaputt = 0; const nur = (process.argv[2] || '').split(',').filter(Boolean);
  for(const [n, f] of laeufe.filter(([n], k) => !nur.length || nur.includes(String(k)) || nur.includes(n))){ const t = Date.now(); try { await f(); console.log('ok    ', n, Date.now() - t, 'ms'); } catch(e){ kaputt++; console.log('FEHLER', n, e.message, e.stack.split('\n').filter(z => /test\/\w+\.mjs/.test(z)).slice(0, 3).map(z => z.match(/\w+\.mjs:\d+/)[0]).join(' ')); } }
  console.log('Skriptfehler:', fehler.length ? fehler : 'keine'); console.log('Layoutmängel:', mangel.length ? mangel.map(m => m.join(' ')).join('\n') : 'keine'); console.log('Rollt:', [...new Set(rollt)].join(' | ') || 'nirgends');
  ws.close(); const zu = new Promise(g => chrome.on('exit', g)); chrome.kill(); await zu; await warte(300); try { rmSync(prof, { recursive: true, force: true }); } catch { /* Temp */ }
  process.exit(kaputt || fehler.length ? 1 : 0);
}
