/* Datenformat: siehe vorlage.js */
window.EXPERIMENT = {
  id: 'parallel',
  titel: 'Mehrere Zweige',
  bild: `<svg viewBox="0 0 300 300" role="img" aria-label="Stromkreis mit parallelen Zweigen, Strommesser im Hauptkreis">
    <path d="M132 50H50V220H250V50H164M50 120H250M50 170H250"/>
    <g data-g="spannung"><path d="M132 30V70M148 38V62M164 30V70"/><text x="214" y="30" text-anchor="middle">Spannung</text></g>
    <g data-g="widerstand"><rect class="geraet" x="130" y="112" width="40" height="16" rx="3"/><rect class="geraet" x="130" y="162" width="40" height="16" rx="3"/><rect class="geraet" x="130" y="212" width="40" height="16" rx="3"/><text x="150" y="102" text-anchor="middle">Widerstand</text></g>
    <g data-g="zweige"><path class="mass" d="M272 120L272 220M279 120L265 120M279 220L265 220"/><text x="292" y="258" text-anchor="end">Anzahl der Zweige</text></g>
    <g data-g="strom"><circle class="geraet" cx="50" cy="85" r="17"/><text x="50" y="91" text-anchor="middle">A</text><text x="14" y="30" text-anchor="start">Strom</text></g>
  </svg>`,

  groessen: [
    { id: 'strom', name: 'Gesamtstromstärke', artikel: 'die', einheit: 'mA', icon: 'strom' },
    { id: 'zweige', name: 'Anzahl der Zweige', artikel: 'die', einheit: '', icon: 'anzahl', bereich: [1, 10], bereichText: 'Wie viele nebeneinander?' },
    { id: 'spannung', name: 'Spannung', artikel: 'die', einheit: 'V', icon: 'spannung', bereich: [0.1, 12], bereichText: 'Höchstens 12 V' },
    { id: 'widerstand', name: 'Widerstand je Zweig', artikel: 'der', einheit: 'Ω', icon: 'widerstand', bereich: [10, 100000], bereichText: 'Wert in Ohm?' },
  ],
  messgroesse: 'strom',
  fragen: [
    { id: 'zweige', text: 'Beeinflusst die Anzahl der Zweige die Gesamtstromstärke?' },
    { id: 'spannung', text: 'Beeinflusst die Spannung die Gesamtstromstärke?' },
    { id: 'widerstand', text: 'Beeinflusst der Widerstand je Zweig die Gesamtstromstärke?' },
  ],

  messung: { ablesung: 1, stellen: 1 },
  mindestpunkte: 4,
  sicherheit: 'Höchstens 12 V, nie die Steckdose. Bauteile werden heiß.',
  tipps: [
    { text: 'Strommesser direkt an die Quelle, vor die Zweige', bild: 'strom' },
    { text: 'Gleiche Bauteile in allen Zweigen', bild: 'widerstand' },
  ],
};
