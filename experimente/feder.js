/* Datenformat: siehe vorlage.js */
window.EXPERIMENT = {
  id: 'feder',
  titel: 'Feder dehnen',
  bild: `<svg viewBox="0 0 300 300" role="img" aria-label="Schraubenfeder mit angehängtem Gewicht">
    <path class="stativ" d="M60 26H220"/>
    <g data-g="federn"><path d="M140 26v12l16 6-32 10 32 10-32 10 32 10-32 10 32 10-32 10 16 6v22"/><text x="168" y="84" text-anchor="start">Feder</text></g>
    <path class="hilfslinie" d="M80 96H124"/>
    <g data-g="verlaengerung"><path class="mass" d="M88 96L88 142M95 96L81 96M95 142L81 142"/><text x="16" y="170" text-anchor="start">Verlängerung</text></g>
    <g data-g="kraft"><rect class="koerper" x="118" y="142" width="44" height="44" rx="3"/><path class="mass" d="M140 194V244M130 230l10 14 10-14"/><text x="154" y="232" text-anchor="start">Zugkraft</text></g>
  </svg>`,

  groessen: [
    { id: 'federn', name: 'Anzahl der Federn', artikel: 'die', einheit: '', icon: 'feder', bereich: [1, 6], bereichText: 'Wie viele hintereinander?' },
    { id: 'kraft', name: 'Zugkraft', artikel: 'die', einheit: 'N', icon: 'kraft', bereich: [0.05, 20], bereichText: 'Kraft in Newton?' },
    { id: 'verlaengerung', name: 'Verlängerung', artikel: 'die', einheit: 'cm', icon: 'laenge' },
    { id: 'sorte', name: 'Federsorte', artikel: 'die', einheit: '', icon: 'feder', text: true, beispiel: 'z. B. blau' },
  ],
  messgroesse: 'verlaengerung',
  fragen: [
    { id: 'kraft', text: 'Beeinflusst die Zugkraft die Verlängerung?' },
    { id: 'federn', text: 'Beeinflusst die Anzahl der Federn die Verlängerung?' },
  ],

  messung: { ablesung: 0.3, stellen: 1 },
  mindestpunkte: 4,
  sicherheit: 'Feder nicht überdehnen. Füße weg unter dem Gewicht.',
  tipps: [
    { text: 'Verlängerung = Länge jetzt − Länge ohne Gewicht', bild: 'laenge' },
    { text: '100 g ziehen mit etwa 1 N', bild: 'masse' },
  ],
};
