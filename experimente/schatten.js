/* Datenformat: siehe vorlage.js */
window.EXPERIMENT = {
  id: 'schatten',
  titel: 'Schatten',
  bild: `<svg viewBox="0 0 300 300" role="img" aria-label="Lampe, Gegenstand und Schirm mit Schatten">
    <path class="licht" d="M36 140 125 105 260 52M36 140 125 175 260 228"/>
    <circle class="leuchtet" cx="36" cy="140" r="12"/>
    <g data-g="groesse"><rect class="koerper" x="121" y="105" width="8" height="70" rx="3"/><text x="125" y="76" text-anchor="middle">Gegenstand</text></g>
    <path class="stativ" d="M260 30V250"/>
    <g data-g="schatten"><path class="mass" d="M250 54V226"/><text x="240" y="145" text-anchor="end">Schatten</text></g>
    <g data-g="abstand"><path class="mass" d="M36 268L123 268M36 261L36 275M123 261L123 275"/><text x="80" y="292" text-anchor="middle">Abstand 1</text></g>
    <g data-g="schirm"><path class="mass" d="M127 268L258 268M127 261L127 275M258 261L258 275"/><text x="194" y="292" text-anchor="middle">Abstand 2</text></g>
  </svg>`,

  groessen: [
    { id: 'groesse', name: 'Größe des Gegenstands', artikel: 'die', einheit: 'cm', icon: 'hoehe', bereich: [1, 40], bereichText: 'Größe in Zentimetern?' },
    { id: 'schatten', name: 'Schattengröße', artikel: 'die', einheit: 'cm', icon: 'schatten' },
    { id: 'abstand', name: 'Abstand Lampe–Gegenstand', artikel: 'der', einheit: 'cm', icon: 'abstand', bereich: [5, 300], bereichText: 'Abstand in Zentimetern?' },
    { id: 'schirm', name: 'Abstand Gegenstand–Schirm', artikel: 'der', einheit: 'cm', icon: 'abstand', bereich: [1, 300], bereichText: 'Abstand in Zentimetern?' },
  ],
  messgroesse: 'schatten',
  fragen: [
    { id: 'abstand', text: 'Beeinflusst der Abstand Lampe–Gegenstand die Schattengröße?' },
    { id: 'schirm', text: 'Beeinflusst der Abstand Gegenstand–Schirm die Schattengröße?' },
    { id: 'groesse', text: 'Beeinflusst die Größe des Gegenstands die Schattengröße?' },
  ],

  messung: { ablesung: 0.4, stellen: 1 },
  mindestpunkte: 4,
  sicherheit: 'Nicht in die Lampe sehen. Sie kann heiß werden.',
  tipps: [
    { text: 'Kleine, helle Lampe: scharfer Schatten', bild: 'lampe' },
    { text: 'Nur ein Teil bewegt sich', bild: 'konstant' },
  ],
};
