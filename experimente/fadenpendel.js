/* Datenformat: siehe README.md */
window.EXPERIMENT = {
  id: 'fadenpendel',
  titel: 'Fadenpendel',

  // Elemente mit data-g="<Größen-id>" werden hervorgehoben, wenn die Frage gewählt ist
  bild: `<svg viewBox="0 0 300 300" role="img" aria-label="Fadenpendel: Länge, Masse, Auslenkung">
    <path class="stativ" d="M70 24h160"/>
    <path class="hilfslinie" d="M150 24v236"/>
    <path class="faden" d="M150 24 230 214"/>
    <g data-g="auslenkung"><path class="mass" d="M150 124a100 100 0 0 0 38.800-7.840"/><text x="140" y="150" text-anchor="end">Auslenkung</text></g>
    <g data-g="laenge"><path class="mass" d="M181 11 261 201M174.500 13.700l13-5.400M254.500 203.700l13-5.400"/><text x="232" y="100">Länge</text></g>
    <g data-g="masse"><circle class="koerper" cx="230" cy="214" r="24"/><text x="230" y="264" text-anchor="middle">Masse</text></g>
  </svg>`,

  groessen: [
    { id: 'masse', name: 'Masse', artikel: 'die', einheit: 'g', bereich: [5, 2000], bereichText: 'Masse in Gramm?',
      icon: '<path d="M9 7a3 3 0 1 1 6 0M7 7h10l3 13H4z"/>' },
    { id: 'periodendauer', name: 'Periodendauer', artikel: 'die', einheit: 's',
      icon: '<circle cx="12" cy="14" r="7.500"/><path d="M12 14V9.500M9.500 3h5M12 3v3.500"/>',
      hinweis: { aendern: 'Könnt ihr die Periodendauer direkt einstellen?' } },
    { id: 'auslenkung', name: 'Auslenkung', artikel: 'die', einheit: '°', bereich: [1, 10], bereichText: 'Klein bleiben: höchstens 10°',
      bereichVariiert: [1, 20], bereichVariiertText: 'Klein bleiben: höchstens 20°',
      icon: '<path d="M12 3v17M12 3l7 15M12 15a12 12 0 0 0 4.700-1"/>' },
    { id: 'laenge', name: 'Länge', artikel: 'die', einheit: 'cm', bereich: [10, 400], bereichText: 'Länge in Zentimetern?',
      icon: '<path d="M12 3v18M8 3h8M8 21h8M12 8h2.500M12 12h2.500M12 16h2.500"/>' },
  ],

  messgroesse: 'periodendauer',
  fragen: [
    { id: 'laenge', text: 'Beeinflusst die Länge die Periodendauer?' },
    { id: 'masse', text: 'Beeinflusst die Masse die Periodendauer?' },
    { id: 'auslenkung', text: 'Beeinflusst die Auslenkung die Periodendauer?' },
  ],

  messung: {
    eingabe: 'Zeit für {n} Schwingungen', einheit: 's',     // was in die Tabelle kommt
    teiler: { wort: 'Schwingungen', wahl: [5, 10, 20], start: 10 }, // Ergebnis = Eingabe : n
    ablesung: 0.2,        // Unsicherheit einer Eingabe (Stoppen von Hand), in der Einheit der Eingabe
    stellen: 2,           // Nachkommastellen des Ergebnisses
    verdacht: 'verzählt?',
  },
  mindestpunkte: 4,

  tipps: [
    { text: 'Hin und zurück = 1 Schwingung', bild: '<path class="hilfslinie" d="M60 10v72"/><path d="M60 10 28 70M60 10l32 60"/><circle cx="28" cy="72" r="8"/><circle cx="92" cy="72" r="8"/><path class="mass" d="M40 92h40M74 87l6 5-6 5M80 103H40M46 98l-6 5 6 5"/>' },
    { text: 'Länge: bis zur Mitte des Körpers', bild: '<path d="M30 10h60M60 10v70"/><circle cx="60" cy="88" r="16"/><path class="mass" d="M92 10v78M86 10h12M66 88h32"/>' },
    { text: 'Unten stoppen, dort ist es am schnellsten', bild: '<path d="M60 10v66"/><circle cx="60" cy="84" r="8"/><path class="hilfslinie" d="M60 10 28 70M60 10l32 60"/><path class="mass" d="M60 98v14M54 104l6-6 6 6"/>' },
  ],
};
