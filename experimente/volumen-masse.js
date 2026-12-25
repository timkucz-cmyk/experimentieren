/* Datenformat: siehe vorlage.js */
window.EXPERIMENT = {
  id: 'volumen-masse',
  titel: 'Volumen und Masse',
  bild: `<svg viewBox="0 0 300 300" role="img" aria-label="Körper im Messzylinder und Waage">
    <g data-g="volumen"><rect class="wasser" x="63" y="122" width="54" height="118" rx="2"/><path d="M60 60V243H120V60M60 90h14M60 120h14M60 150h14M60 180h14M60 210h14"/><rect class="koerper" x="76" y="206" width="28" height="28" rx="3"/><text x="90" y="272" text-anchor="middle">Volumen</text></g>
    <g data-g="masse"><rect class="geraet" x="170" y="206" width="100" height="34" rx="3"/><path class="stativ" d="M162 200H278"/><rect class="koerper" x="204" y="164" width="32" height="32" rx="3"/><path d="M200 223h40"/><text x="220" y="272" text-anchor="middle">Masse</text></g>
  </svg>`,

  groessen: [
    { id: 'material', name: 'Material', artikel: 'das', einheit: '', icon: 'material', text: true, beispiel: 'z. B. Aluminium' },
    { id: 'masse', name: 'Masse', artikel: 'die', einheit: 'g', icon: 'masse' },
    { id: 'temperatur', name: 'Temperatur', artikel: 'die', einheit: '°C', icon: 'temperatur', bereich: [5, 40], bereichText: 'Raumtemperatur messen' },
    { id: 'volumen', name: 'Volumen', artikel: 'das', einheit: 'cm³', icon: 'volumen', bereich: [1, 1000], bereichText: 'Volumen in Kubikzentimetern?' },
  ],
  messgroesse: 'masse',
  fragen: [
    { id: 'volumen', text: 'Beeinflusst das Volumen die Masse?' },
  ],

  messung: { ablesung: 2, stellen: 1 },
  mindestpunkte: 4,
  tipps: [
    { text: 'Volumen = Wasserstand nachher − vorher', bild: 'volumen' },
    { text: '1 ml = 1 cm³', bild: 'tropfen' },
  ],
};
