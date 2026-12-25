/* Datenformat: siehe vorlage.js */
window.EXPERIMENT = {
  id: 'lampenkette',
  titel: 'Lampen hintereinander',
  bild: `<svg viewBox="0 0 300 300" role="img" aria-label="Stromkreis mit mehreren Lampen hintereinander">
    <path d="M132 60H50V210H250V60H164"/>
    <g data-g="spannung"><path class="stativ" d="M132 40V80"/><path d="M148 48V72M164 40V80"/><text x="148" y="26" text-anchor="middle">Spannung</text></g>
    <g data-g="anzahl"><circle class="kontur" cx="95" cy="210" r="13"/><path d="M86 201l18 18M104 201l-18 18"/><circle class="kontur" cx="150" cy="210" r="13"/><path d="M141 201l18 18M159 201l-18 18"/><circle class="kontur" cx="205" cy="210" r="13"/><path d="M196 201l18 18M214 201l-18 18"/><path class="mass" d="M80 238L220 238M80 231L80 245M220 231L220 245"/><text x="150" y="264" text-anchor="middle">Anzahl</text></g>
    <g data-g="stromstaerke"><circle class="geraet" cx="50" cy="135" r="17"/><text x="50" y="141" text-anchor="middle">A</text><text x="76" y="141" text-anchor="start">Stromstärke</text></g>
  </svg>`,

  groessen: [
    { id: 'stromstaerke', name: 'Stromstärke', artikel: 'die', einheit: 'mA', icon: 'strom' },
    { id: 'lampe', name: 'Lampensorte', artikel: 'die', einheit: '', icon: 'lampe', text: true, beispiel: 'z. B. 6 V' },
    { id: 'anzahl', name: 'Anzahl der Lampen', artikel: 'die', einheit: '', icon: 'anzahl', bereich: [1, 8], bereichText: 'Wie viele Lampen?' },
    { id: 'spannung', name: 'Spannung der Quelle', artikel: 'die', einheit: 'V', icon: 'spannung', bereich: [1, 12], bereichText: 'Höchstens 12 V' },
  ],
  messgroesse: 'stromstaerke',
  fragen: [
    { id: 'anzahl', text: 'Beeinflusst die Anzahl der Lampen die Stromstärke?' },
    { id: 'spannung', text: 'Beeinflusst die Spannung die Stromstärke?' },
  ],

  messung: { ablesung: 2, stellen: 0 },
  mindestpunkte: 4,
  sicherheit: 'Nur Batterie oder Netzgerät, nie die Steckdose.',
  tipps: [
    { text: 'Strommesser in den Kreis einbauen', bild: 'strom' },
    { text: 'Mit dem größten Messbereich beginnen', bild: 'ablesen' },
  ],
};
