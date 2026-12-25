/* Datenformat: siehe vorlage.js */
window.EXPERIMENT = {
  id: 'erwaermen',
  titel: 'Wasser wird erwärmt',
  bild: `<svg viewBox="0 0 300 300" role="img" aria-label="Becher auf einer Heizplatte mit Thermometer">
    <g data-g="menge"><rect class="wasser" x="98" y="120" width="104" height="77" rx="2"/><path d="M95 90V200H205V90"/><text x="214" y="160" text-anchor="start">Menge</text></g>
    <g data-g="temperatur"><path class="stativ" d="M165 28V145"/><circle class="koerper" cx="165" cy="155" r="9"/><text x="178" y="46" text-anchor="start">Temperatur</text></g>
    <g data-g="leistung"><rect class="koerper" x="75" y="206" width="150" height="18" rx="3"/><text x="150" y="252" text-anchor="middle">Heizleistung</text></g>
    <g data-g="zeit"><circle class="kontur" cx="44" cy="72" r="26"/><path d="M44 72V54M44 72l11 7"/><text x="44" y="122" text-anchor="middle">Heizzeit</text></g>
  </svg>`,

  groessen: [
    { id: 'zeit', name: 'Heizzeit', artikel: 'die', einheit: 'min', icon: 'zeit', bereich: [0, 30], bereichText: 'Zeit in Minuten?' },
    { id: 'menge', name: 'Wassermenge', artikel: 'die', einheit: 'ml', icon: 'tropfen', bereich: [50, 1000], bereichText: 'Menge in Millilitern?' },
    { id: 'start', name: 'Starttemperatur', artikel: 'die', einheit: '°C', icon: 'temperatur', bereich: [5, 40], bereichText: 'Kaltes Wasser nehmen' },
    { id: 'temperatur', name: 'Temperatur', artikel: 'die', einheit: '°C', icon: 'temperatur' },
    { id: 'leistung', name: 'Heizleistung', artikel: 'die', einheit: 'W', icon: 'heizung', bereich: [20, 2200], bereichText: 'Leistung in Watt?' },
  ],
  messgroesse: 'temperatur',
  fragen: [
    { id: 'zeit', text: 'Hängt die Temperatur von der Heizzeit ab?' },
    { id: 'menge', text: 'Beeinflusst die Wassermenge die Temperatur?' },
  ],

  messung: { ablesung: 1, stellen: 1, verlauf: false },
  mindestpunkte: 4,
  sicherheit: 'Schutzbrille auf. Heißes nicht anfassen, nichts umstoßen.',
  tipps: [
    { text: 'Vor dem Ablesen umrühren', bild: 'temperatur' },
    { text: 'Thermometer nicht auf den Boden stellen', bild: 'becher' },
  ],
};
