/* Datenformat: siehe vorlage.js */
window.EXPERIMENT = {
  id: 'solarzelle',
  titel: 'Solarzelle',
  bild: `<svg viewBox="0 0 300 300" role="img" aria-label="Lampe beleuchtet eine geneigte Solarzelle mit Strommesser">
    <circle class="leuchtet" cx="150" cy="40" r="16"/>
    <path class="licht" d="M138 60 108 180M162 60 192 180M150 62V176"/>
    <g data-g="flaeche"><g transform="rotate(-14 150 196)"><rect class="koerper" x="94" y="190" width="112" height="12" rx="3"/></g><text x="214" y="176" text-anchor="start">Fläche</text></g>
    <g data-g="neigung"><path class="hilfslinie" d="M76 214H224"/><path class="mass" d="M96 212A54 54 0 0 1 97 200"/><text x="88" y="204" text-anchor="end">Neigung</text></g>
    <g data-g="abstand"><path class="mass" d="M60 40L60 174M67 40L53 40M67 174L53 174"/><text x="12" y="26" text-anchor="start">Abstand</text></g>
    <path d="M190 194H250V212M110 218V250H233"/>
    <g data-g="strom"><circle class="geraet" cx="250" cy="230" r="17"/><text x="250" y="236" text-anchor="middle">A</text><text x="228" y="280" text-anchor="middle">Stromstärke</text></g>
  </svg>`,

  groessen: [
    { id: 'abstand', name: 'Abstand der Lampe', artikel: 'der', einheit: 'cm', icon: 'abstand', bereich: [10, 300], bereichText: 'Mindestens 10 cm' },
    { id: 'strom', name: 'Stromstärke', artikel: 'die', einheit: 'mA', icon: 'strom' },
    { id: 'flaeche', name: 'Beleuchtete Fläche', artikel: 'die', einheit: 'cm²', icon: 'flaeche', bereich: [1, 2000], bereichText: 'Fläche in Quadratzentimetern?' },
    { id: 'neigung', name: 'Neigung der Zelle', artikel: 'die', einheit: '°', icon: 'winkel', bereich: [0, 85], bereichText: '0°: Licht trifft senkrecht auf' },
  ],
  messgroesse: 'strom',
  fragen: [
    { id: 'abstand', text: 'Beeinflusst der Abstand der Lampe die Stromstärke?' },
    { id: 'neigung', text: 'Beeinflusst die Neigung der Zelle die Stromstärke?' },
    { id: 'flaeche', text: 'Beeinflusst die beleuchtete Fläche die Stromstärke?' },
  ],

  messung: { ablesung: 2, stellen: 1 },
  mindestpunkte: 4,
  sicherheit: 'Die Lampe wird heiß. Mindestens 10 cm Abstand.',
  tipps: [
    { text: 'Fläche: mit Pappe abdecken', bild: 'flaeche' },
    { text: 'Fenster zu, sonst misst die Sonne mit', bild: 'licht' },
  ],
};
