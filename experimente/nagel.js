/* Datenformat: siehe vorlage.js */
window.EXPERIMENT = {
  id: 'nagel',
  titel: 'Nagel im Styropor',
  bild: `<svg viewBox="0 0 300 300" role="img" aria-label="Körper fällt auf einen Nagel im Styropor">
    <g data-g="masse"><rect class="koerper" x="126" y="36" width="48" height="40" rx="3"/><text x="186" y="62" text-anchor="start">Masse</text></g>
    <path class="hilfslinie" d="M150 84V150"/>
    <g data-g="hoehe"><path class="mass" d="M104 76L104 160M111 76L97 76M111 160L97 160"/><text x="94" y="124" text-anchor="end">Fallhöhe</text></g>
    <g data-g="nagel"><path class="dick" d="M138 162H162"/><path class="dick" d="M150 162V234"/><text x="170" y="184" text-anchor="start">Nagel</text></g>
    <rect class="glas" x="70" y="200" width="160" height="64" rx="3"/>
    <g data-g="tiefe"><path class="mass" d="M196 201L196 236M203 201L189 201M203 236L189 236"/><text x="150" y="288" text-anchor="middle">Eindringtiefe</text></g>
  </svg>`,

  groessen: [
    { id: 'tiefe', name: 'Eindringtiefe', artikel: 'die', einheit: 'mm', icon: 'hoehe' },
    { id: 'nagel', name: 'Nageldicke', artikel: 'die', einheit: 'mm', icon: 'loch', bereich: [0.5, 10], bereichText: 'Dicke in Millimetern?' },
    { id: 'masse', name: 'Masse des Körpers', artikel: 'die', einheit: 'g', icon: 'masse', bereich: [5, 1000], bereichText: 'Masse in Gramm?' },
    { id: 'hoehe', name: 'Fallhöhe', artikel: 'die', einheit: 'cm', icon: 'hoehe', bereich: [2, 150], bereichText: 'Höhe in Zentimetern?' },
  ],
  messgroesse: 'tiefe',
  fragen: [
    { id: 'hoehe', text: 'Beeinflusst die Fallhöhe die Eindringtiefe?' },
    { id: 'masse', text: 'Beeinflusst die Masse die Eindringtiefe?' },
  ],

  messung: { ablesung: 2, stellen: 1 },
  mindestpunkte: 4,
  sicherheit: 'Finger weg, bevor der Körper fällt.',
  tipps: [
    { text: 'Jedes Mal eine neue Stelle im Styropor', bild: 'material' },
    { text: 'Fallhöhe: Unterkante bis Nagelkopf', bild: 'hoehe' },
  ],
};
