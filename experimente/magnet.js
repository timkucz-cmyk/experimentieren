/* Datenformat: siehe vorlage.js */
window.EXPERIMENT = {
  id: 'magnet',
  titel: 'Stärke von Magneten',
  bild: `<svg viewBox="0 0 300 300" role="img" aria-label="Magnet über Büroklammern mit Pappe dazwischen">
    <g data-g="anzahl"><rect class="nordpol" x="110" y="30" width="40" height="60" rx="3"/><rect class="koerper" x="150" y="30" width="40" height="60" rx="3"/><text x="204" y="66" text-anchor="start">Magnete</text></g>
    <g data-g="abstand"><path d="M70 104H230M70 116H230M70 128H230"/><path class="mass" d="M52 92L52 138M59 92L45 92M59 138L45 138"/><text x="42" y="172" text-anchor="middle">Abstand</text></g>
    <g data-g="klammern"><path d="M110 146v16a5 5 0 0 0 10 0v-20a4 4 0 0 0-8 0"/><path d="M130 146v16a5 5 0 0 0 10 0v-20a4 4 0 0 0-8 0"/><path d="M150 146v16a5 5 0 0 0 10 0v-20a4 4 0 0 0-8 0"/><path d="M170 146v16a5 5 0 0 0 10 0v-20a4 4 0 0 0-8 0"/><path d="M120 178v16a5 5 0 0 0 10 0v-20a4 4 0 0 0-8 0"/><path d="M140 178v16a5 5 0 0 0 10 0v-20a4 4 0 0 0-8 0"/><path d="M160 178v16a5 5 0 0 0 10 0v-20a4 4 0 0 0-8 0"/><text x="150" y="238" text-anchor="middle">Klammern</text></g>
  </svg>`,

  groessen: [
    { id: 'anzahl', name: 'Anzahl der Magnete', artikel: 'die', einheit: '', icon: 'magnet', bereich: [1, 10], bereichText: 'Wie viele Magnete?' },
    { id: 'abstand', name: 'Abstand vom Magneten', artikel: 'der', einheit: 'mm', icon: 'abstand', bereich: [0, 50], bereichText: 'Abstand in Millimetern?' },
    { id: 'klammer', name: 'Länge einer Klammer', artikel: 'die', einheit: 'mm', icon: 'klammer', bereich: [15, 80], bereichText: 'Länge in Millimetern?' },
    { id: 'klammern', name: 'Anzahl der Klammern', artikel: 'die', einheit: '', icon: 'anzahl' },
  ],
  messgroesse: 'klammern',
  fragen: [
    { id: 'abstand', text: 'Beeinflusst der Abstand die Anzahl der Klammern?' },
    { id: 'anzahl', text: 'Beeinflusst die Anzahl der Magnete die Anzahl der Klammern?' },
  ],

  messung: { ablesung: 2, stellen: 1 },
  mindestpunkte: 4,
  sicherheit: 'Magnete weg von Tablet, Handy und Herzschrittmacher.',
  tipps: [
    { text: 'Abstand: Pappen dazwischenlegen', bild: 'abstand' },
    { text: 'Zählen, was hängen bleibt', bild: 'anzahl' },
  ],
};
