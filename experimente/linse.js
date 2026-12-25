/* Datenformat: siehe vorlage.js */
window.EXPERIMENT = {
  id: 'linse',
  titel: 'Bilder mit der Linse',
  bild: `<svg viewBox="0 0 300 300" role="img" aria-label="Gegenstand, Sammellinse und scharfes Bild auf dem Schirm">
    <path class="licht" d="M50 100 150 100 262 196M50 100 262 196"/>
    <path class="hilfslinie" d="M30 150H280"/>
    <g data-g="groesse"><path class="dick" d="M50 150V102M40 114l10-14 10 14"/><text x="12" y="84" text-anchor="start">Gegenstand</text></g>
    <g data-g="brennweite"><path class="glas" d="M150 66C172 110 172 190 150 234C128 190 128 110 150 66Z"/><text x="150" y="54" text-anchor="middle">Linse</text></g>
    <path class="stativ" d="M262 60V240"/>
    <text x="252" y="54" text-anchor="middle">Schirm</text>
    <g data-g="gegenstandsweite"><path class="mass" d="M50 262L148 262M50 255L50 269M148 255L148 269"/><text x="98" y="288" text-anchor="middle">Abstand 1</text></g>
    <g data-g="bildweite"><path class="mass" d="M152 262L262 262M152 255L152 269M262 255L262 269"/><text x="208" y="288" text-anchor="middle">Bildweite</text></g>
  </svg>`,

  groessen: [
    { id: 'brennweite', name: 'Brennweite der Linse', artikel: 'die', einheit: 'cm', icon: 'linse', bereich: [3, 50], bereichText: 'Steht auf der Linse' },
    { id: 'bildweite', name: 'Bildweite', artikel: 'die', einheit: 'cm', icon: 'abstand' },
    { id: 'groesse', name: 'Größe des Gegenstands', artikel: 'die', einheit: 'cm', icon: 'hoehe', bereich: [0.5, 20], bereichText: 'Größe in Zentimetern?' },
    { id: 'gegenstandsweite', name: 'Abstand Gegenstand–Linse', artikel: 'der', einheit: 'cm', icon: 'abstand', bereich: [4, 300], bereichText: 'Abstand in Zentimetern?' },
  ],
  messgroesse: 'bildweite',
  fragen: [
    { id: 'gegenstandsweite', text: 'Beeinflusst der Abstand Gegenstand–Linse die Bildweite?' },
    { id: 'groesse', text: 'Beeinflusst die Größe des Gegenstands die Bildweite?' },
    { id: 'brennweite', text: 'Beeinflusst die Brennweite die Bildweite?', verlauf: false },
  ],

  messung: { ablesung: 1, stellen: 1 },
  mindestpunkte: 4,
  sicherheit: 'Linse nie in die Sonne halten. Nicht in die Lampe sehen.',
  tipps: [
    { text: 'Schirm schieben, bis das Bild scharf ist', bild: 'linse' },
    { text: 'Kein scharfes Bild? Gegenstand weiter weg', bild: 'abstand' },
  ],
};
