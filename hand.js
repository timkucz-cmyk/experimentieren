/* Tippen oder freihand schreiben. Baut auf stift.js auf (Kopie aus dem Stunden-Cockpit).
   Ein Schriftstück s = { an: freihand gewählt, zeichen: Kurzzeichen, striche, feld }; Getipptes bleibt daneben erhalten. */
'use strict';
const grenze = (v, a, b) => Math.max(a, Math.min(b, v));
const h = (tag, p = {}) => { const e = document.createElement(tag); for(const [k, v] of Object.entries(p)) k === 'className' ? e.className = v : e.setAttribute(k, v); return e; };
const neueSchrift = () => ({ an: false, zeichen: '', striche: [], feld: null });
const beschrieben = s => !!(s && s.striche && s.striche.length);

/* Striche als SVG in Textfarbe, auf den beschriebenen Bereich zugeschnitten; gross: Höhe in em, 0 = volle Breite */
function schriftBild(s, text, gross = 1.7){
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for(const { p } of s.striche) for(let i = 0; i < p.length; i += 3){ x0 = Math.min(x0, p[i]); x1 = Math.max(x1, p[i]); y0 = Math.min(y0, p[i + 1]); y1 = Math.max(y1, p[i + 1]); }
  const r = v => +v.toFixed(1), rand = 6, b = Math.max(40, x1 - x0) + 2 * rand, ho = Math.max(gross ? 60 : 40, y1 - y0) + 2 * rand, dick = Math.max(5.5, gross ? ho * .05 : 0);
  const weg = p => { const n = p.length / 3, X = i => r(p[3 * i]), Y = i => r(p[3 * i + 1]); let d = `M${X(0)} ${Y(0)}`; if(n === 1) return d + 'h.1'; for(let i = 1; i < n - 1; i++) d += `Q${X(i)} ${Y(i)} ${r((p[3 * i] + p[3 * i + 3]) / 2)} ${r((p[3 * i + 1] + p[3 * i + 4]) / 2)}`; return d + `L${X(n - 1)} ${Y(n - 1)}`; };
  return `<svg class="schrift${gross ? '' : ' voll'}" viewBox="${r((x0 + x1 - b) / 2)} ${r((y0 + y1 - ho) / 2)} ${r(b)} ${r(ho)}" ${gross ? `width="${r(b / ho * gross)}em" height="${gross}em"` : ''} role="img" aria-label="${esc(text || 'Handschrift')}"><path stroke-width="${r(dick)}" d="${s.striche.map(q => weg(q.p)).join('')}"/></svg>`;
}

/* Schreibfläche mit Radierer und Rückgängig in ziel; geaendert() nach jeder Änderung */
function papier(ziel, s, geaendert){
  ziel.innerHTML = `<div class="papier aktiv"></div><div class="stifte"><button type="button" class="rund" data-rad aria-label="Radierer" aria-pressed="false">${icon('radierer')}</button><button type="button" class="rund" data-zur aria-label="Rückgängig">${icon('rueckgaengig')}</button></div>`;
  const rad = ziel.querySelector('[data-rad]'), zur = ziel.querySelector('[data-zur]');
  const stand = () => { zur.disabled = !b.kannZurueck; rad.setAttribute('aria-pressed', b.wahl === 'radierer'); };
  const b = schreibblatt(s, () => { stand(); geaendert(); });
  ziel.firstChild.append(b.blatt);
  rad.onclick = () => b.waehle(b.wahl === 'radierer' ? 0 : 'radierer');
  zur.onclick = () => b.zurueck();
  stand();
}
