/* Datenformat: siehe vorlage.js */
window.EXPERIMENT = {
  id: 'abkuehlen',
  titel: 'Wasser kühlt ab',
  bild: `<svg viewBox="0 0 300 300" role="img" aria-label="Becher mit warmem Wasser, Thermometer und Uhr">
    <g data-g="menge"><rect class="wasser" x="93" y="164" width="104" height="83" rx="2"/><path d="M90 130V250H200V130"/><text x="145" y="276" text-anchor="middle">Wassermenge</text></g>
    <g data-g="temperatur"><path class="stativ" d="M160 60V190"/><circle class="koerper" cx="160" cy="200" r="9"/><text x="172" y="78" text-anchor="start">Temperatur</text></g>
    <g data-g="start"><path class="mass" d="M108 116c-8-12 8-18 0-32M130 116c-8-12 8-18 0-32"/><text x="116" y="72" text-anchor="middle">Start</text></g>
    <g data-g="zeit"><circle class="kontur" cx="48" cy="72" r="26"/><path d="M48 72V54M48 72l11 7"/><text x="48" y="122" text-anchor="middle">Zeit</text></g>
  </svg>`,

  groessen: [
    { id: 'menge', name: 'Wassermenge', artikel: 'die', einheit: 'ml', icon: 'tropfen', bereich: [20, 1000], bereichText: 'Menge in Millilitern?' },
    { id: 'temperatur', name: 'Temperatur', artikel: 'die', einheit: '°C', icon: 'temperatur' },
    { id: 'zeit', name: 'Zeit', artikel: 'die', einheit: 'min', icon: 'zeit', bereich: [0, 90], bereichText: 'Zeit in Minuten?' },
    { id: 'start', name: 'Starttemperatur', artikel: 'die', einheit: '°C', icon: 'temperatur', bereich: [25, 60], bereichText: 'Höchstens 60 °C' },
    { id: 'becher', name: 'Becher', artikel: 'der', einheit: '', icon: 'becher', text: true, beispiel: 'z. B. Glas' },
  ],
  messgroesse: 'temperatur',
  fragen: [
    { id: 'zeit', text: 'Hängt die Temperatur von der Zeit ab?' },
    { id: 'menge', text: 'Beeinflusst die Wassermenge die Temperatur?' },
    { id: 'start', text: 'Beeinflusst die Starttemperatur die Temperatur später?' },
  ],

  messung: { ablesung: 1, stellen: 1 },
  mindestpunkte: 4,
  sicherheit: 'Wasser höchstens 60 °C. Becher sicher hinstellen.',
  tipps: [
    { text: 'Vor dem Ablesen umrühren', bild: 'temperatur' },
    { text: 'Uhr läuft durch, nur ablesen', bild: 'zeit' },
  ],
};
