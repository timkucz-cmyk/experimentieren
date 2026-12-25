/* Datenformat: siehe vorlage.js */
window.EXPERIMENT = {
  id: 'reflexion',
  titel: 'Licht am Spiegel',
  bild: `<svg viewBox="0 0 300 300" role="img" aria-label="Lichtbündel trifft auf einen Spiegel">
    <path class="stativ" d="M40 230H260"/>
    <path class="hilfslinie" d="M150 230V50"/>
    <path class="licht" d="M52 76 150 230"/>
    <circle class="leuchtet" cx="46" cy="66" r="13"/>
    <g data-g="einfallswinkel"><path class="mass" d="M101.6 154.1A90 90 0 0 1 150 140"/><text x="124" y="126" text-anchor="middle">ein</text></g>
    <g data-g="reflexionswinkel"><path class="hilfslinie" d="M150 140A90 90 0 0 1 240 230"/><text x="216" y="150" text-anchor="middle">aus?</text></g>
    <g data-g="abstand"><path class="mass" d="M32 88L126 236M37.9 84.2L26.1 91.8M131.9 232.2L120.1 239.8"/><text x="52" y="184" text-anchor="middle">Abstand</text></g>
  </svg>`,

  groessen: [
    { id: 'reflexionswinkel', name: 'Reflexionswinkel', artikel: 'der', einheit: '°', icon: 'winkel' },
    { id: 'einfallswinkel', name: 'Einfallswinkel', artikel: 'der', einheit: '°', icon: 'winkel', bereich: [0, 85], bereichText: 'Winkel zum Lot, höchstens 85°' },
    { id: 'abstand', name: 'Abstand der Lampe', artikel: 'der', einheit: 'cm', icon: 'abstand', bereich: [1, 200], bereichText: 'Abstand in Zentimetern?' },
    { id: 'farbe', name: 'Lichtfarbe', artikel: 'die', einheit: '', icon: 'licht', text: true, beispiel: 'z. B. weiß' },
  ],
  messgroesse: 'reflexionswinkel',
  fragen: [
    { id: 'einfallswinkel', text: 'Beeinflusst der Einfallswinkel den Reflexionswinkel?' },
    { id: 'abstand', text: 'Beeinflusst der Abstand der Lampe den Reflexionswinkel?' },
  ],

  messung: { ablesung: 2, stellen: 1 },
  mindestpunkte: 4,
  sicherheit: 'Nie in Laser oder Lampe sehen, auch nicht im Spiegel.',
  tipps: [
    { text: 'Winkel zum Lot messen, nicht zum Spiegel', bild: '<path d="M10 100h100"/><path class="hilfslinie" d="M60 100V14"/><path d="M20 30 60 100"/><path class="mass" d="M38 62A44 44 0 0 1 60 56"/>' },
    { text: 'Schmales Lichtbündel genau auf den Fußpunkt', bild: 'licht' },
  ],
};
