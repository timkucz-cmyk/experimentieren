/* Datenformat: siehe vorlage.js */
window.EXPERIMENT = {
  id: 'schiefe-ebene',
  titel: 'Wagen rollt bergab',
  bild: `<svg viewBox="0 0 300 300" role="img" aria-label="Wagen rollt eine schräge Fahrbahn hinunter">
    <path class="stativ" d="M24 230H280"/>
    <path class="stativ" d="M40 130 270 226"/>
    <g data-g="hoehe"><path class="mass" d="M36 136L36 224M43 136L29 136M43 224L29 224"/><text x="48" y="200" text-anchor="start">Höhe</text></g>
    <g data-g="masse"><g transform="rotate(22.700 80 130)"><rect class="koerper" x="60" y="98" width="60" height="22" rx="3"/><circle class="kontur" cx="74" cy="125" r="7"/><circle class="kontur" cx="106" cy="125" r="7"/></g><text x="130" y="100" text-anchor="start">Masse</text></g>
    <g data-g="strecke"><path class="mass" d="M138 130L262 182M140.7 123.5L135.3 136.5M264.7 175.5L259.3 188.5"/><text x="214" y="136" text-anchor="start">Strecke</text></g>
    <g data-g="zeit"><circle class="kontur" cx="236" cy="58" r="26"/><path d="M236 58V40M236 58l11 7"/><text x="200" y="64" text-anchor="end">Zeit</text></g>
  </svg>`,

  groessen: [
    { id: 'masse', name: 'Masse des Wagens', artikel: 'die', einheit: 'g', icon: 'masse', bereich: [20, 3000], bereichText: 'Masse in Gramm?' },
    { id: 'strecke', name: 'Strecke', artikel: 'die', einheit: 'cm', icon: 'laenge', bereich: [10, 400], bereichText: 'Strecke in Zentimetern?' },
    { id: 'zeit', name: 'Zeit', artikel: 'die', einheit: 's', icon: 'zeit' },
    { id: 'hoehe', name: 'Höhe des Bahnendes', artikel: 'die', einheit: 'cm', icon: 'hoehe', bereich: [1, 50], bereichText: 'Höhe in Zentimetern?' },
  ],
  messgroesse: 'zeit',
  fragen: [
    { id: 'strecke', text: 'Beeinflusst die Strecke die Zeit?' },
    { id: 'hoehe', text: 'Beeinflusst die Höhe die Zeit?' },
    { id: 'masse', text: 'Beeinflusst die Masse des Wagens die Zeit?' },
  ],

  messung: { ablesung: 0.2, stellen: 2 },
  mindestpunkte: 4,
  sicherheit: 'Wagen am Ende der Bahn auffangen.',
  tipps: [
    { text: 'Loslassen, nicht anschieben', bild: 'wagen' },
    { text: 'Eine Person lässt los und stoppt', bild: 'zeit' },
  ],
};
