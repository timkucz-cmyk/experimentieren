/* Datenformat: siehe vorlage.js */
window.EXPERIMENT = {
  id: 'lochkamera',
  titel: 'Lochkamera',
  bild: `<svg viewBox="0 0 300 300" role="img" aria-label="Gegenstand, Lochkamera und Bild auf dem Schirm">
    <path class="licht" d="M50 80 262 205M50 190 262 73"/>
    <g data-g="gegenstandsgroesse"><path class="dick" d="M50 190V82M40 96l10-16 10 16"/><text x="12" y="66" text-anchor="start">Gegenstand</text></g>
    <path d="M165 142V215H262M165 132V60H262"/>
    <g data-g="lochgroesse"><path class="mass" d="M165 120v11M165 143v11"/><text x="165" y="48" text-anchor="middle">Loch</text></g>
    <path class="stativ" d="M262 60V215"/>
    <g data-g="bildgroesse"><path class="mass" d="M250 76V198"/><text x="240" y="145" text-anchor="end">Bild</text></g>
    <g data-g="gegenstandsweite"><path class="mass" d="M50 250L163 250M50 243L50 257M163 243L163 257"/><text x="100" y="276" text-anchor="middle">Abstand 1</text></g>
    <g data-g="bildweite"><path class="mass" d="M167 250L262 250M167 243L167 257M262 243L262 257"/><text x="214" y="276" text-anchor="middle">Abstand 2</text></g>
  </svg>`,

  groessen: [
    { id: 'bildgroesse', name: 'Bildgröße', artikel: 'die', einheit: 'cm', icon: 'hoehe' },
    { id: 'lochgroesse', name: 'Lochdurchmesser', artikel: 'der', einheit: 'mm', icon: 'loch', bereich: [0.3, 10], bereichText: 'Durchmesser in Millimetern?' },
    { id: 'gegenstandsweite', name: 'Abstand Gegenstand–Loch', artikel: 'der', einheit: 'cm', icon: 'abstand', bereich: [5, 500], bereichText: 'Abstand in Zentimetern?' },
    { id: 'bildweite', name: 'Abstand Loch–Schirm', artikel: 'der', einheit: 'cm', icon: 'abstand', bereich: [3, 100], bereichText: 'Abstand in Zentimetern?' },
    { id: 'gegenstandsgroesse', name: 'Größe des Gegenstands', artikel: 'die', einheit: 'cm', icon: 'hoehe', bereich: [1, 100], bereichText: 'Größe in Zentimetern?' },
  ],
  messgroesse: 'bildgroesse',
  fragen: [
    { id: 'gegenstandsweite', text: 'Beeinflusst der Abstand Gegenstand–Loch die Bildgröße?' },
    { id: 'bildweite', text: 'Beeinflusst der Abstand Loch–Schirm die Bildgröße?' },
    { id: 'lochgroesse', text: 'Beeinflusst der Lochdurchmesser die Bildgröße?' },
  ],

  messung: { ablesung: 0.2, stellen: 1 },
  mindestpunkte: 4,
  sicherheit: 'Nie durch das Loch in die Sonne sehen.',
  tipps: [
    { text: 'Raum abdunkeln, heller Gegenstand', bild: 'lampe' },
    { text: 'Bild auf dem Schirm mit dem Lineal messen', bild: 'laenge' },
  ],
};
