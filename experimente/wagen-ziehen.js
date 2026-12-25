/* Datenformat: siehe vorlage.js */
window.EXPERIMENT = {
  id: 'wagen-ziehen',
  titel: 'Wagen wird gezogen',
  bild: `<svg viewBox="0 0 300 300" role="img" aria-label="Wagen auf der Fahrbahn, Faden über Umlenkrolle, Gewicht">
    <path class="stativ" d="M24 150H236"/>
    <g data-g="masse"><rect class="koerper" x="40" y="112" width="60" height="22" rx="3"/><circle class="kontur" cx="54" cy="139" r="7"/><circle class="kontur" cx="86" cy="139" r="7"/><text x="70" y="100" text-anchor="middle">Masse</text></g>
    <path d="M100 124H246A12 12 0 0 1 258 136V190"/>
    <circle class="kontur" cx="246" cy="136" r="11"/>
    <g data-g="kraft"><rect class="koerper" x="243" y="190" width="30" height="34" rx="3"/><text x="282" y="252" text-anchor="end">Zugkraft</text></g>
    <g data-g="strecke"><path class="mass" d="M100 176L220 176M100 169L100 183M220 169L220 183"/><text x="160" y="202" text-anchor="middle">Strecke</text></g>
    <g data-g="zeit"><circle class="kontur" cx="196" cy="56" r="26"/><path d="M196 56V38M196 56l11 7"/><text x="232" y="62" text-anchor="start">Zeit</text></g>
  </svg>`,

  groessen: [
    { id: 'strecke', name: 'Strecke', artikel: 'die', einheit: 'cm', icon: 'laenge', bereich: [10, 400], bereichText: 'Strecke in Zentimetern?' },
    { id: 'zeit', name: 'Zeit', artikel: 'die', einheit: 's', icon: 'zeit' },
    { id: 'kraft', name: 'Zugkraft', artikel: 'die', einheit: 'N', icon: 'kraft', bereich: [0.02, 5], bereichText: 'Kraft in Newton?' },
    { id: 'masse', name: 'Gesamtmasse', artikel: 'die', einheit: 'g', icon: 'masse', bereich: [50, 5000], bereichText: 'Masse in Gramm?' },
  ],
  messgroesse: 'zeit',
  fragen: [
    { id: 'kraft', text: 'Beeinflusst die Zugkraft die Zeit?' },
    { id: 'masse', text: 'Beeinflusst die Gesamtmasse die Zeit?' },
    { id: 'strecke', text: 'Beeinflusst die Strecke die Zeit?' },
  ],

  messung: { ablesung: 0.2, stellen: 2 },
  mindestpunkte: 4,
  sicherheit: 'Wagen vor der Rolle auffangen. Füße weg unter dem Gewicht.',
  tipps: [
    { text: 'Gesamtmasse = Wagen + alle Gewichte', bild: 'masse' },
    { text: 'Mehr Zugkraft: Gewichte vom Wagen an den Faden umhängen', bild: 'wagen' },
  ],
};
