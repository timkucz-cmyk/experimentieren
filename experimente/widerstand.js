/* Datenformat: siehe vorlage.js */
window.EXPERIMENT = {
  id: 'widerstand',
  titel: 'Spannung und Stromstärke',
  bild: `<svg viewBox="0 0 300 300" role="img" aria-label="Stromkreis mit Widerständen in Reihe, Strommesser und Quelle">
    <path d="M132 60H50V210H250V60H164"/>
    <g data-g="spannung"><path d="M132 40V80M148 48V72M164 40V80"/><text x="148" y="26" text-anchor="middle">Spannung</text></g>
    <g data-g="widerstand"><rect class="geraet" x="90" y="202" width="40" height="16" rx="3"/><rect class="geraet" x="170" y="202" width="40" height="16" rx="3"/><text x="150" y="190" text-anchor="middle">Widerstand</text></g>
    <g data-g="anzahl"><path class="mass" d="M88 236L212 236M88 229L88 243M212 229L212 243"/><text x="150" y="262" text-anchor="middle">Anzahl in Reihe</text></g>
    <g data-g="stromstaerke"><circle class="geraet" cx="50" cy="135" r="17"/><text x="50" y="141" text-anchor="middle">A</text><text x="76" y="141" text-anchor="start">Stromstärke</text></g>
  </svg>`,

  groessen: [
    { id: 'spannung', name: 'Spannung', artikel: 'die', einheit: 'V', icon: 'spannung', bereich: [0.1, 12], bereichText: 'Höchstens 12 V' },
    { id: 'widerstand', name: 'Widerstand je Bauteil', artikel: 'der', einheit: 'Ω', icon: 'widerstand', bereich: [10, 100000], bereichText: 'Wert in Ohm?' },
    { id: 'stromstaerke', name: 'Stromstärke', artikel: 'die', einheit: 'mA', icon: 'strom' },
    { id: 'anzahl', name: 'Anzahl in Reihe', artikel: 'die', einheit: '', icon: 'anzahl', bereich: [1, 10], bereichText: 'Wie viele hintereinander?' },
  ],
  messgroesse: 'stromstaerke',
  fragen: [
    { id: 'spannung', text: 'Beeinflusst die Spannung die Stromstärke?' },
    { id: 'widerstand', text: 'Beeinflusst der Widerstand die Stromstärke?' },
    { id: 'anzahl', text: 'Beeinflusst die Anzahl in Reihe die Stromstärke?' },
  ],

  messung: { ablesung: 1, stellen: 1 },
  mindestpunkte: 4,
  sicherheit: 'Höchstens 12 V, nie die Steckdose. Bauteile werden heiß.',
  tipps: [
    { text: 'Strommesser in den Kreis einbauen', bild: 'strom' },
    { text: 'Spannungsmesser neben das Bauteil', bild: 'spannung' },
  ],
};
