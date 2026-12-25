/* Datenformat: siehe vorlage.js */
window.EXPERIMENT = {
  id: 'hebel',
  titel: 'Hebel',
  bild: `<svg viewBox="0 0 300 300" role="img" aria-label="Zweiseitiger Hebel mit Last und Kraftmesser">
    <path class="stativ" d="M30 120H270"/>
    <path d="M150 122 132 200H168Z"/>
    <g data-g="last"><rect class="koerper" x="42" y="134" width="40" height="40" rx="3"/><path d="M62 122v12"/><text x="62" y="198" text-anchor="middle">Last</text></g>
    <g data-g="kraft"><rect class="geraet" x="231" y="122" width="18" height="70" rx="3"/><path d="M231 142h9M231 154h9M231 166h9M240 192v14"/><text x="240" y="230" text-anchor="middle">Kraft</text></g>
    <g data-g="lastarm"><path class="mass" d="M62 96L148 96M62 89L62 103M148 89L148 103"/><text x="100" y="80" text-anchor="middle">Lastarm</text></g>
    <g data-g="kraftarm"><path class="mass" d="M152 96L240 96M152 89L152 103M240 89L240 103"/><text x="204" y="80" text-anchor="middle">Kraftarm</text></g>
  </svg>`,

  groessen: [
    { id: 'kraft', name: 'Kraft', artikel: 'die', einheit: 'N', icon: 'kraft' },
    { id: 'kraftarm', name: 'Kraftarm', artikel: 'der', einheit: 'cm', icon: 'abstand', bereich: [1, 100], bereichText: 'Länge in Zentimetern?' },
    { id: 'last', name: 'Last', artikel: 'die', einheit: 'N', icon: 'masse', bereich: [0.1, 20], bereichText: 'Last in Newton?' },
    { id: 'lastarm', name: 'Lastarm', artikel: 'der', einheit: 'cm', icon: 'abstand', bereich: [1, 100], bereichText: 'Länge in Zentimetern?' },
  ],
  messgroesse: 'kraft',
  fragen: [
    { id: 'kraftarm', text: 'Beeinflusst der Kraftarm die Kraft?' },
    { id: 'last', text: 'Beeinflusst die Last die Kraft?' },
    { id: 'lastarm', text: 'Beeinflusst der Lastarm die Kraft?' },
  ],

  messung: { ablesung: 0.1, stellen: 2 },
  mindestpunkte: 4,
  sicherheit: 'Finger weg vom Hebel, Füße weg unter der Last.',
  tipps: [
    { text: 'Arme ab der Drehachse messen', bild: 'abstand' },
    { text: 'Hebel waagerecht, Kraftmesser senkrecht', bild: 'kraft' },
  ],
};
