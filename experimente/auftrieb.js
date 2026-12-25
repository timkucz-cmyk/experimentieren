/* Datenformat: siehe vorlage.js */
window.EXPERIMENT = {
  id: 'auftrieb',
  titel: 'Auftrieb',
  bild: `<svg viewBox="0 0 300 300" role="img" aria-label="Körper hängt am Kraftmesser im Wasser">
    <path class="stativ" d="M60 20H220"/>
    <path d="M150 20v12"/>
    <g data-g="auftrieb"><rect class="geraet" x="141" y="32" width="18" height="70" rx="3"/><path d="M141 52h9M141 64h9M141 76h9M150 102v14"/><text x="168" y="62" text-anchor="start">Auftriebskraft</text></g>
    <g data-g="fluessigkeit"><rect class="wasser" x="83" y="170" width="134" height="81" rx="2"/><path d="M80 130V254H220V130"/></g>
    <g data-g="masse"><rect class="koerper" x="128" y="116" width="44" height="100" rx="3"/></g>
    <path d="M150 116v14"/>
    <g data-g="volumen"><path class="mass" d="M108 170L108 216M115 170L101 170M115 216L101 216"/><text x="150" y="280" text-anchor="middle">Eingetauchtes Volumen</text></g>
  </svg>`,

  groessen: [
    { id: 'masse', name: 'Masse des Körpers', artikel: 'die', einheit: 'g', icon: 'masse', bereich: [5, 2000], bereichText: 'Masse in Gramm?' },
    { id: 'volumen', name: 'Eingetauchtes Volumen', artikel: 'das', einheit: 'cm³', icon: 'volumen', bereich: [1, 1000], bereichText: 'Volumen in Kubikzentimetern?' },
    { id: 'fluessigkeit', name: 'Flüssigkeit', artikel: 'die', einheit: '', icon: 'tropfen', text: true, beispiel: 'z. B. Wasser' },
    { id: 'auftrieb', name: 'Auftriebskraft', artikel: 'die', einheit: 'N', icon: 'kraft' },
  ],
  messgroesse: 'auftrieb',
  fragen: [
    { id: 'volumen', text: 'Beeinflusst das eingetauchte Volumen die Auftriebskraft?' },
    { id: 'masse', text: 'Beeinflusst die Masse die Auftriebskraft?' },
  ],

  messung: { ablesung: 0.05, stellen: 2 },
  mindestpunkte: 4,
  tipps: [
    { text: 'Auftriebskraft = Anzeige in Luft − Anzeige im Wasser', bild: 'kraft' },
    { text: 'Der Körper berührt weder Boden noch Rand', bild: 'becher' },
  ],
};
