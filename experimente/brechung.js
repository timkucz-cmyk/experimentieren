/* Datenformat: siehe vorlage.js */
window.EXPERIMENT = {
  id: 'brechung',
  titel: 'Licht geht in Glas',
  bild: `<svg viewBox="0 0 300 300" role="img" aria-label="Lichtbündel geht von Luft in einen Glaskörper">
    <g data-g="material"><path class="glas" d="M60 150A90 90 0 0 0 240 150Z"/><text x="258" y="200" text-anchor="middle">Glas</text></g>
    <path class="hilfslinie" d="M150 30V270"/>
    <path class="licht" d="M60 60 150 150"/>
    <circle class="leuchtet" cx="53" cy="53" r="13"/>
    <g data-g="einfallswinkel"><path class="mass" d="M100.5 100.5A70 70 0 0 1 150 80"/><text x="142" y="66" text-anchor="end">ein</text></g>
    <g data-g="brechungswinkel"><path class="hilfslinie" d="M150 212A62 62 0 0 0 212 150"/><text x="178" y="186" text-anchor="middle">?</text></g>
  </svg>`,

  groessen: [
    { id: 'einfallswinkel', name: 'Einfallswinkel', artikel: 'der', einheit: '°', icon: 'winkel', bereich: [0, 85], bereichText: 'Winkel zum Lot, höchstens 85°' },
    { id: 'farbe', name: 'Lichtfarbe', artikel: 'die', einheit: '', icon: 'licht', text: true, beispiel: 'z. B. rot' },
    { id: 'brechungswinkel', name: 'Brechungswinkel', artikel: 'der', einheit: '°', icon: 'winkel' },
    { id: 'material', name: 'Material', artikel: 'das', einheit: '', icon: 'material', text: true, beispiel: 'z. B. Acrylglas' },
  ],
  messgroesse: 'brechungswinkel',
  fragen: [
    { id: 'einfallswinkel', text: 'Beeinflusst der Einfallswinkel den Brechungswinkel?' },
  ],

  messung: { ablesung: 2, stellen: 1 },
  mindestpunkte: 4,
  sicherheit: 'Nie in Laser oder Lampe sehen, auch nicht im Spiegel.',
  tipps: [
    { text: 'Winkel zum Lot messen', bild: 'winkel' },
    { text: 'Licht genau auf die Mitte der flachen Seite', bild: 'licht' },
  ],
};
