/* Datenformat: siehe vorlage.js */
window.EXPERIMENT = {
  id: 'gewichtskraft',
  titel: 'Masse und Gewichtskraft',
  bild: `<svg viewBox="0 0 300 300" role="img" aria-label="Massestück hängt an einem Kraftmesser">
    <path class="stativ" d="M60 26H200"/>
    <path d="M140 26V42"/>
    <g data-g="gewichtskraft"><rect class="geraet" x="131" y="42" width="18" height="70" rx="3"/><path d="M131 62h9M131 74h9M131 86h9M140 112v14"/><text x="158" y="82" text-anchor="start">Gewichtskraft</text></g>
    <g data-g="masse"><rect class="koerper" x="118" y="126" width="44" height="44" rx="3"/><text x="172" y="155" text-anchor="start">Masse</text></g>
    <path class="stativ" d="M40 264H260"/>
    <g data-g="hoehe"><path class="mass" d="M96 170L96 260M103 170L89 170M103 260L89 260"/><text x="86" y="222" text-anchor="end">Höhe</text></g>
  </svg>`,

  groessen: [
    { id: 'hoehe', name: 'Höhe über dem Boden', artikel: 'die', einheit: 'cm', icon: 'hoehe', bereich: [0, 300], bereichText: 'Höhe in Zentimetern?' },
    { id: 'masse', name: 'Masse', artikel: 'die', einheit: 'g', icon: 'masse', bereich: [5, 2000], bereichText: 'Masse in Gramm?' },
    { id: 'gewichtskraft', name: 'Gewichtskraft', artikel: 'die', einheit: 'N', icon: 'kraft' },
    { id: 'material', name: 'Material', artikel: 'das', einheit: '', icon: 'material', text: true, beispiel: 'z. B. Eisen' },
  ],
  messgroesse: 'gewichtskraft',
  fragen: [
    { id: 'masse', text: 'Beeinflusst die Masse die Gewichtskraft?' },
    { id: 'hoehe', text: 'Beeinflusst die Höhe die Gewichtskraft?' },
  ],

  messung: { ablesung: 0.1, stellen: 2 },
  mindestpunkte: 4,
  sicherheit: 'Füße weg unter dem Massestück.',
  tipps: [
    { text: 'Kraftmesser vorher auf null stellen', bild: 'kraft' },
    { text: 'Senkrecht halten und auf Ruhe warten', bild: 'hoehe' },
  ],
};
