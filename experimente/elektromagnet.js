/* Datenformat: siehe vorlage.js */
window.EXPERIMENT = {
  id: 'elektromagnet',
  titel: 'Elektromagnet',
  bild: `<svg viewBox="0 0 300 300" role="img" aria-label="Spule mit Eisenkern hält Büroklammern">
    <g data-g="kern"><rect class="geraet" x="134" y="40" width="32" height="130" rx="3"/></g>
    <g data-g="windungen"><path class="dick" d="M124 60c0 10 52 10 52 0M124 78c0 10 52 10 52 0M124 96c0 10 52 10 52 0M124 114c0 10 52 10 52 0M124 132c0 10 52 10 52 0"/><text x="186" y="100" text-anchor="start">Windungen</text></g>
    <path d="M124 60H50V160M124 132H90V206H50V194"/>
    <g data-g="strom"><circle class="geraet" cx="50" cy="177" r="17"/><text x="50" y="183" text-anchor="middle">A</text><text x="8" y="28" text-anchor="start">Stromstärke</text></g>
    <g data-g="klammern"><path d="M136 182v16a5 5 0 0 0 10 0v-20a4 4 0 0 0-8 0"/><path d="M154 182v16a5 5 0 0 0 10 0v-20a4 4 0 0 0-8 0"/><path d="M145 212v16a5 5 0 0 0 10 0v-20a4 4 0 0 0-8 0"/><text x="180" y="222" text-anchor="start">Klammern</text></g>
  </svg>`,

  groessen: [
    { id: 'windungen', name: 'Windungszahl', artikel: 'die', einheit: '', icon: 'spule', bereich: [10, 2000], bereichText: 'Wie viele Windungen?' },
    { id: 'klammern', name: 'Anzahl der Klammern', artikel: 'die', einheit: '', icon: 'klammer' },
    { id: 'strom', name: 'Stromstärke', artikel: 'die', einheit: 'A', icon: 'strom', bereich: [0.05, 3], bereichText: 'Höchstens 3 A' },
    { id: 'kern', name: 'Kern', artikel: 'der', einheit: '', icon: 'material', text: true, beispiel: 'z. B. Eisen' },
  ],
  messgroesse: 'klammern',
  fragen: [
    { id: 'strom', text: 'Beeinflusst die Stromstärke die Anzahl der Klammern?' },
    { id: 'windungen', text: 'Beeinflusst die Windungszahl die Anzahl der Klammern?' },
  ],

  messung: { ablesung: 2, stellen: 1 },
  mindestpunkte: 4,
  sicherheit: 'Nur Netzgerät. Kurz einschalten: Die Spule wird heiß.',
  tipps: [
    { text: 'Ausschalten, Klammern lösen, neu messen', bild: 'klammer' },
    { text: 'Zählen, was hängen bleibt', bild: 'anzahl' },
  ],
};
