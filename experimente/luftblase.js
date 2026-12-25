/* Datenformat: siehe vorlage.js */
window.EXPERIMENT = {
  id: 'luftblase',
  titel: 'Luftblase im Rohr',
  bild: `<svg viewBox="0 0 300 300" role="img" aria-label="Schräges wassergefülltes Rohr mit aufsteigender Luftblase">
    <path class="stativ" d="M30 250H270"/>
    <path d="M50 240 250 90M62 256 262 106M50 240L62 256M250 90L262 106"/>
    <circle class="leuchtet" cx="196" cy="140" r="8"/>
    <g data-g="strecke"><path class="mass" d="M74 202L176 126M69.8 196.4L78.2 207.6M171.8 120.4L180.2 131.6"/><text x="112" y="146" text-anchor="end">Strecke</text></g>
    <g data-g="neigung"><path class="mass" d="M150 250A98 98 0 0 0 132 191"/><text x="160" y="226" text-anchor="start">Neigung</text></g>
    <g data-g="zeit"><circle class="kontur" cx="60" cy="62" r="26"/><path d="M60 62V44M60 62l11 7"/><text x="60" y="112" text-anchor="middle">Zeit</text></g>
  </svg>`,

  groessen: [
    { id: 'zeit', name: 'Zeit', artikel: 'die', einheit: 's', icon: 'zeit' },
    { id: 'strecke', name: 'Strecke', artikel: 'die', einheit: 'cm', icon: 'laenge', bereich: [5, 300], bereichText: 'Strecke in Zentimetern?' },
    { id: 'neigung', name: 'Neigung des Rohrs', artikel: 'die', einheit: '°', icon: 'winkel', bereich: [3, 90], bereichText: 'Winkel zum Tisch?' },
    { id: 'rohr', name: 'Rohrdurchmesser', artikel: 'der', einheit: 'mm', icon: 'loch', bereich: [4, 50], bereichText: 'Durchmesser in Millimetern?' },
  ],
  messgroesse: 'zeit',
  fragen: [
    { id: 'strecke', text: 'Beeinflusst die Strecke die Zeit?' },
    { id: 'neigung', text: 'Beeinflusst die Neigung des Rohrs die Zeit?' },
  ],

  messung: { ablesung: 0.3, stellen: 2 },
  mindestpunkte: 4,
  tipps: [
    { text: 'Blase erst ein Stück laufen lassen, dann stoppen', bild: 'zeit' },
    { text: 'Immer dieselbe Blase', bild: 'konstant' },
  ],
};
