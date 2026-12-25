/* Datenformat: siehe vorlage.js */
window.EXPERIMENT = {
  id: 'induktion',
  titel: 'Magnet fällt durch die Spule',
  bild: `<svg viewBox="0 0 300 300" role="img" aria-label="Magnet fällt in eine Spule, Spannungsmesser angeschlossen">
    <g data-g="magnete"><rect class="nordpol" x="136" y="30" width="28" height="22" rx="3"/><rect class="koerper" x="136" y="52" width="28" height="22" rx="3"/><text x="176" y="58" text-anchor="start">Magnet</text></g>
    <path class="hilfslinie" d="M150 80V130"/>
    <g data-g="hoehe"><path class="mass" d="M108 74L108 146M115 74L101 74M115 146L101 146"/><text x="98" y="116" text-anchor="end">Fallhöhe</text></g>
    <g data-g="windungen"><path class="dick" d="M118 156c0 12 64 12 64 0M118 174c0 12 64 12 64 0M118 192c0 12 64 12 64 0M118 210c0 12 64 12 64 0"/><text x="108" y="190" text-anchor="end">Windungen</text></g>
    <path d="M182 156H244V168M182 210H244V202"/>
    <g data-g="spannung"><circle class="geraet" cx="244" cy="185" r="17"/><text x="244" y="191" text-anchor="middle">V</text><text x="290" y="244" text-anchor="end">Spannung</text></g>
    <path class="stativ" d="M110 262H190"/>
  </svg>`,

  groessen: [
    { id: 'windungen', name: 'Windungszahl', artikel: 'die', einheit: '', icon: 'spule', bereich: [20, 20000], bereichText: 'Wie viele Windungen?' },
    { id: 'hoehe', name: 'Fallhöhe', artikel: 'die', einheit: 'cm', icon: 'hoehe', bereich: [1, 200], bereichText: 'Höhe in Zentimetern?' },
    { id: 'spannung', name: 'Höchste Spannung', artikel: 'die', einheit: 'V', icon: 'spannung' },
    { id: 'magnete', name: 'Anzahl der Magnete', artikel: 'die', einheit: '', icon: 'magnet', bereich: [1, 10], bereichText: 'Wie viele Magnete?' },
  ],
  messgroesse: 'spannung',
  fragen: [
    { id: 'hoehe', text: 'Beeinflusst die Fallhöhe die höchste Spannung?' },
    { id: 'windungen', text: 'Beeinflusst die Windungszahl die höchste Spannung?' },
    { id: 'magnete', text: 'Beeinflusst die Anzahl der Magnete die höchste Spannung?' },
  ],

  messung: { ablesung: 0.1, stellen: 2 },
  mindestpunkte: 4,
  sicherheit: 'Magnet weich auffangen, weg von Tablet und Herzschrittmacher.',
  tipps: [
    { text: 'Nur den höchsten Ausschlag, ohne Vorzeichen', bild: 'spannung' },
    { text: 'Fallhöhe bis zur Mitte der Spule', bild: 'hoehe' },
  ],
};
