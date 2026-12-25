/* Datenformat: siehe vorlage.js */
window.EXPERIMENT = {
  id: 'transformator',
  titel: 'Transformator',
  bild: `<svg viewBox="0 0 300 300" role="img" aria-label="Transformator mit zwei Spulen auf einem Eisenkern">
    <path d="M80 60H220V220H80ZM112 92H188V188H112Z"/>
    <g data-g="n1"><path class="dick" d="M70 104h52M70 120h52M70 136h52M70 152h52M70 168h52"/><text x="96" y="250" text-anchor="middle">Windungen 1</text></g>
    <g data-g="n2"><path class="dick" d="M178 112h52M178 128h52M178 144h52M178 160h52"/><text x="214" y="274" text-anchor="middle">Windungen 2</text></g>
    <g data-g="u1"><path d="M70 104H34M70 168H34"/><circle class="geraet" cx="34" cy="136" r="17"/><path d="M34 104v15M34 153v15"/><text x="34" y="142" text-anchor="middle">V</text><text x="8" y="46" text-anchor="start">Eingang</text></g>
    <g data-g="u2"><path d="M230 112H266V119M230 160H266V153"/><circle class="geraet" cx="266" cy="136" r="17"/><text x="266" y="142" text-anchor="middle">V</text><text x="292" y="46" text-anchor="end">Ausgang</text></g>
  </svg>`,

  groessen: [
    { id: 'u2', name: 'Ausgangsspannung', artikel: 'die', einheit: 'V', icon: 'spannung' },
    { id: 'n1', name: 'Windungszahl am Eingang', artikel: 'die', einheit: '', icon: 'spule', bereich: [300, 2000], bereichText: 'Mindestens 300 Windungen' },
    { id: 'n2', name: 'Windungszahl am Ausgang', artikel: 'die', einheit: '', icon: 'spule', bereich: [5, 1200], bereichText: 'Höchstens 1200 Windungen' },
    { id: 'u1', name: 'Eingangsspannung', artikel: 'die', einheit: 'V', icon: 'spannung', bereich: [0.5, 6], bereichText: 'Höchstens 6 V' },
  ],
  messgroesse: 'u2',
  fragen: [
    { id: 'n2', text: 'Beeinflusst die Windungszahl am Ausgang die Ausgangsspannung?' },
    { id: 'n1', text: 'Beeinflusst die Windungszahl am Eingang die Ausgangsspannung?' },
    { id: 'u1', text: 'Beeinflusst die Eingangsspannung die Ausgangsspannung?' },
  ],

  messung: { ablesung: 0.2, stellen: 2 },
  mindestpunkte: 4,
  sicherheit: 'Eingang: Wechselspannung bis 6 V, nie die Steckdose.',
  tipps: [
    { text: 'Eisenkern schließen', bild: 'material' },
    { text: 'Umbauen nur bei ausgeschaltetem Netzgerät', bild: 'spannung' },
  ],
};
