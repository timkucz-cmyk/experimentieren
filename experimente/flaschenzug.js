/* Datenformat: siehe vorlage.js */
window.EXPERIMENT = {
  id: 'flaschenzug',
  titel: 'Flaschenzug',
  bild: `<svg viewBox="0 0 300 300" role="img" aria-label="Flaschenzug mit Last und Kraftmesser">
    <path class="stativ" d="M50 24H240"/>
    <circle class="kontur" cx="120" cy="62" r="18"/>
    <circle class="kontur" cx="120" cy="160" r="18"/>
    <path d="M120 24V62M120 160V194"/>
    <g data-g="seile"><path class="dick" d="M102 62V160M138 160V62"/><text x="90" y="116" text-anchor="end">Seile</text></g>
    <path d="M138 160V62M102 62A18 18 0 0 1 138 62"/>
    <path d="M138 62 212 110"/>
    <g data-g="zugkraft"><g transform="translate(212 110)"><rect class="geraet" x="-9" y="0" width="18" height="70" rx="3"/><path d="M-9 20h9M-9 32h9M-9 44h9M0 70v14"/></g><text x="212" y="214" text-anchor="middle">Zugkraft</text></g>
    <g data-g="last"><rect class="koerper" x="98" y="194" width="44" height="40" rx="3"/><text x="120" y="258" text-anchor="middle">Last</text></g>
    <g data-g="hubhoehe"><path class="mass" d="M70 194L70 234M77 194L63 194M77 234L63 234"/><text x="60" y="220" text-anchor="end">Höhe</text></g>
  </svg>`,

  groessen: [
    { id: 'last', name: 'Last', artikel: 'die', einheit: 'N', icon: 'masse', bereich: [0.2, 50], bereichText: 'Last in Newton?' },
    { id: 'hubhoehe', name: 'Hubhöhe', artikel: 'die', einheit: 'cm', icon: 'hoehe', bereich: [1, 200], bereichText: 'Höhe in Zentimetern?' },
    { id: 'seile', name: 'Anzahl der tragenden Seile', artikel: 'die', einheit: '', icon: 'anzahl', bereich: [1, 8], bereichText: 'Wie viele Seile tragen die Last?' },
    { id: 'zugkraft', name: 'Zugkraft', artikel: 'die', einheit: 'N', icon: 'kraft' },
  ],
  messgroesse: 'zugkraft',
  fragen: [
    { id: 'seile', text: 'Beeinflusst die Anzahl der tragenden Seile die Zugkraft?' },
    { id: 'last', text: 'Beeinflusst die Last die Zugkraft?' },
    { id: 'hubhoehe', text: 'Beeinflusst die Hubhöhe die Zugkraft?' },
  ],

  messung: { ablesung: 0.2, stellen: 2 },
  mindestpunkte: 4,
  sicherheit: 'Füße weg unter der Last. Seil nicht loslassen.',
  tipps: [
    { text: 'Langsam und gleichmäßig ziehen', bild: 'kraft' },
    { text: 'Last = angehängter Körper + untere Rollen', bild: 'masse' },
  ],
};
