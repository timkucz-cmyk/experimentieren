/* Icons (24×24, Strich) und Diagramm */
const PFADE = {
  frage: '<path d="M8.500 9a3.500 3.500 0 1 1 5.300 3c-1.200.8-1.800 1.400-1.800 3M12 18.500v.1"/><circle cx="12" cy="12" r="10"/>',
  sortieren: '<rect x="3" y="4" width="5" height="16" rx="1.500"/><rect x="9.500" y="4" width="5" height="16" rx="1.500"/><rect x="16" y="4" width="5" height="16" rx="1.500"/>',
  vermuten: '<path d="M9 18h6M10 21h4M8.500 15a6 6 0 1 1 7 0c-.6.6-.7 1.500-.7 3H9.200c0-1.500-.1-2.400-.7-3z"/>',
  freigabe: '<path d="M4 12.500 9.500 18 20 6.500"/>',
  messen: '<path d="M4 4v16h16"/><circle cx="8.500" cy="14.500" r="1"/><circle cx="12.500" cy="11.500" r="1"/><circle cx="17" cy="7" r="1"/>',
  ergebnis: '<path d="M6 21V4M6 5h12l-3 4 3 4H6"/>',
  aendern: '<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.500"/><circle cx="8" cy="17" r="2.500"/>',
  ablesen: '<path d="M3 17a9 9 0 0 1 18 0M12 17l4-5M3 17h2M19 17h2M12 8v1.500"/>',
  konstant: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  groesser: '<path d="M4 20 20 4M10 4h10v10"/>',
  kleiner: '<path d="M4 4 20 20M10 20h10V10"/>',
  gleich: '<path d="M3 12h18M15 6l6 6-6 6"/>',
  stift: '<path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3"/>',
  hilfe: '<path d="M8.500 9a3.500 3.500 0 1 1 5.300 3c-1.200.8-1.800 1.400-1.800 3M12 18.500v.1"/>',
  neu: '<path d="M5 12a7 7 0 1 0 2-5M4 4v4h4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  weg: '<path d="M6 6l12 12M18 6 6 18"/>',
  weiter: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  zurueck: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  qr: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2M20 14v6h-6M17 17h.1"/>',
  karte: '<rect x="4" y="6" width="16" height="12" rx="2.500"/>',
  tastatur: '<rect x="2.500" y="6" width="19" height="12" rx="2"/><path d="M6 10h.1M10 10h.1M14 10h.1M18 10h.1M8 14.500h8"/>',
  radierer: '<path d="M9 20 3.500 14.500 14 4l6.500 6.500L11 20zM8.500 9.500l6.500 6.500M9 20h12"/>',
  rueckgaengig: '<path d="M4 9h10a5.500 5.500 0 0 1 0 11H8M8 5 4 9l4 4"/>',
  achtung: '<path d="M12 3.500 22 20.500H2zM12 10v5M12 17.800v.1"/>',
  // Größen und Themen: in Experimenten als icon: 'name'
  masse: '<path d="M9 7a3 3 0 1 1 6 0M7 7h10l3 13H4z"/>',
  zeit: '<circle cx="12" cy="14" r="7.500"/><path d="M12 14V9.500M9.500 3h5M12 3v3.500"/>',
  laenge: '<rect x="2" y="8" width="20" height="8" rx="1"/><path d="M6 8v3M10 8v4M14 8v3M18 8v4"/>',
  hoehe: '<path d="M12 3v18M8 7l4-4 4 4M8 17l4 4 4-4M4 3h3M4 21h3"/>',
  abstand: '<path d="M3 5v14M21 5v14M6 12h12M9 9l-3 3 3 3M15 9l3 3-3 3"/>',
  winkel: '<path d="M20 19H4L16 5M11 19a7 7 0 0 0-2.400-5.300"/>',
  kraft: '<path d="M12 3v18M6 15l6 6 6-6"/>',
  temperatur: '<path d="M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0zM12 9v8"/>',
  spannung: '<path d="M2 12h7M9 5v14M14 8.500v7M14 12h8"/>',
  strom: '<path d="M13 2 5 13.500h6L10 22l8.500-12h-6z"/>',
  widerstand: '<path d="M1.500 12H5M19 12h3.500"/><rect x="5" y="8.500" width="14" height="7" rx="1"/>',
  anzahl: '<path d="M9 3 7 21M17 3l-2 18M4 9h17M3 15h17"/>',
  volumen: '<path d="M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9"/>',
  flaeche: '<rect x="4" y="4" width="16" height="16" rx="1"/><path d="M4 12 12 4M4 20 20 4M12 20l8-8"/>',
  tropfen: '<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"/>',
  becher: '<path d="M6 4l1.500 16h9L18 4M6.600 10h10.800"/>',
  lampe: '<circle cx="12" cy="12" r="8"/><path d="M6.300 6.300l11.400 11.400M17.700 6.300 6.300 17.700"/>',
  licht: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
  schatten: '<circle cx="9" cy="9" r="5"/><path d="M13.500 11.500A5 5 0 1 1 9.500 18M17 15h.1M15 18h.1"/>',
  loch: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.500"/>',
  linse: '<path d="M12 2c5 6 5 14 0 20-5-6-5-14 0-20zM2 12h20"/>',
  magnet: '<path d="M5 4v8a7 7 0 0 0 14 0V4h-4.500v8a2.500 2.500 0 0 1-5 0V4zM5 8h4.500M14.500 8H19"/>',
  klammer: '<path d="M8 8v8a4 4 0 0 0 8 0V6.500a3 3 0 0 0-6 0V15a1 1 0 0 0 2.500 0V8"/>',
  spule: '<path d="M2 15h2c0-10 5-10 5 0 0-10 5-10 5 0 0-10 5-10 5 0h3"/>',
  feder: '<path d="M12 2v3l5 2-10 3 10 3-10 3 10 3-5 1v2"/>',
  material: '<path d="M3 17l3-7h12l3 7zM6 10l2-4h8l2 4"/>',
  heizung: '<path d="M4 20h16M8 16c-3-4 3-5 0-10M12 16c-3-4 3-5 0-10M16 16c-3-4 3-5 0-10"/>',
  wagen: '<path d="M3 8h18v7H3z"/><circle cx="7.500" cy="17.500" r="2"/><circle cx="16.500" cy="17.500" r="2"/>',
};
const THEMEN = { Stromkreise: 'lampe', Optik: 'licht', 'Wärmelehre': 'temperatur', Magnetismus: 'magnet', Kraft: 'kraft', 'Druck, Dichte, Auftrieb': 'tropfen', Elektromagnetismus: 'spule', 'Strom und Spannung': 'strom', Bewegung: 'wagen', Energie: 'hoehe', Induktion: 'spule', Energieversorgung: 'licht', Schwingung: 'zeit' };
const icon = n => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${PFADE[n] || n}</svg>`;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const komma = (v, st) => (st === undefined ? String(+v.toPrecision(4)) : v.toFixed(st)).replace('.', ',').replace('-', '−');

/* ps: [{i,x,y,u}], hin: Set auffälliger Zeilen, leer: Achsen auch ohne Punkte. Achsen beginnen immer bei 0. */
/* p.lo, p.hi: Balkenenden, wenn nicht y ± u. frei: Achsen müssen nicht bei 0 beginnen */
function diagramm(ps, xText, yText, hin, frei){
  const B = 640, H = 460, l = 74, r = 24, o = 44, u = 66;
  const lo = p => p.lo ?? p.y - p.u, hi = p => p.hi ?? p.y + p.u, ax = KERN.achse(ps.map(p => p.x), 6, frei), ay = KERN.achse(ps.flatMap(p => [lo(p), hi(p)]).map(v => ps.every(p => p.y >= 0) ? Math.max(0, v) : v), 5, frei);
  const an0 = a => Math.min(a.max, Math.max(a.min, 0));
  const X = v => l + (v - ax.min) / (ax.max - ax.min) * (B - l - r), Y = v => H - u - (v - ay.min) / (ay.max - ay.min) * (H - o - u);
  const f = v => v.toFixed(1), da = ps.length > 0;
  let s = '';
  ax.marken.forEach(m => { s += `<path class="gitter" d="M${f(X(m))} ${o}V${H - u}"/>` + (da ? `<text x="${f(X(m))}" y="${H - u + 26}" text-anchor="middle">${komma(m)}</text>` : ''); });
  ay.marken.forEach(m => { s += `<path class="gitter" d="M${l} ${f(Y(m))}H${B - r}"/>` + (da ? `<text x="${l - 10}" y="${f(Y(m) + 6)}" text-anchor="end">${komma(m)}</text>` : ''); });
  s += `<path class="achse" d="M${f(X(an0(ax)))} ${o - 8}V${H - u}M${l} ${f(Y(an0(ay)))}H${B - r + 8}"/>`;
  s += `<text class="name" x="${B - r}" y="${H - 10}" text-anchor="end">${esc(xText)}</text><text class="name" x="${l - 50}" y="22">${esc(yText)}</text>`;
  ps.forEach(p => {
    const x = f(X(p.x)), a = hin.has(p.i);
    if(p.u > 0) s += `<path class="balken" d="M${x} ${f(Y(lo(p)))}V${f(Y(hi(p)))}M${X(p.x) - 6} ${f(Y(lo(p)))}h12M${X(p.x) - 6} ${f(Y(hi(p)))}h12"/>`;
    s += `<circle class="punkt${a ? ' auf' : ''}" data-i="${p.i}" cx="${x}" cy="${f(Y(p.y))}" r="6"/>`;
    if(a) s += `<circle class="ring" cx="${x}" cy="${f(Y(p.y))}" r="16"/><text class="fragez" x="${f(X(p.x) + (X(p.x) > B - 70 ? -30 : 22))}" y="${f(Y(p.y) - 12)}">?</text>`;
  });
  return `<svg class="diagramm" viewBox="0 0 ${B} ${H}" role="img" aria-label="Diagramm: ${ps.length} Messpunkte" data-achsen="${[ax.min, ax.max, ay.min, ay.max, l, B - r, H - u, o]}">${s}</svg>`;
}

/* Skizzenfeld ohne Zahlen; s: [[x,y]] in 0…1 */
const skizzenPfad = s => s && s.length ? 'M' + s.map(p => `${(30 + p[0] * 340).toFixed(1)} ${(230 - p[1] * 200).toFixed(1)}`).join('L') : '';
const skizze = (s, xName, yName) => `<svg class="skizze" viewBox="0 0 400 270" role="img" aria-label="Skizze der Vermutung"><path class="achse" d="M30 14V230H386M24 22l6-9 6 9M378 224l9 6-9 6"/><text x="384" y="258" text-anchor="end">${esc(xName)}</text><text x="44" y="24">${esc(yName)}</text><path class="linie" d="${skizzenPfad(s)}"/></svg>`;
