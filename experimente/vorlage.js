/* VORLAGE für ein neues Experiment. Kopieren als experimente/<id>.js, ausfüllen,
   in liste.js eintragen, dann prüfen:  node test/pruefen.cjs <id>
   <id>: nur Kleinbuchstaben, Ziffern, Bindestrich. Nichts eintragen, was das Ergebnis verrät. */
window.EXPERIMENT = {
  id: 'vorlage',                 // = Dateiname ohne .js
  titel: 'Kerze unter dem Glas', // neutral, ohne Ergebnis

  // Skizze 300×300. data-g="<Größen-id>": wird hervorgehoben, wenn diese Frage gewählt ist.
  // Klassen: koerper (blau gefüllt), kontur, geraet, stativ (dicke Linie), hilfslinie (gestrichelt),
  //          mass (Maßpfeil), licht, glas, wasser, leuchtet
  bild: `<svg viewBox="0 0 300 300" role="img" aria-label="Kerze unter einem Glas">
    <path class="stativ" d="M40 240H260"/>
    <g data-g="glas"><path d="M90 236V80a30 30 0 0 1 30-30h60a30 30 0 0 1 30 30V236"/><text x="150" y="36" text-anchor="middle">Glasvolumen</text></g>
    <g data-g="docht"><path d="M150 176v-16"/><circle class="leuchtet" cx="150" cy="150" r="10"/><text x="222" y="156">Docht</text></g>
    <rect class="koerper" x="134" y="176" width="32" height="60" rx="3"/>
  </svg>`,

  // 3 bis 5 Größen, bunt gemischt: genau eine wird gemessen, eine je Frage verändert, der Rest bleibt konstant
  groessen: [
    // icon: Name aus zeichen.js (zeit, masse, laenge, hoehe, abstand, winkel, kraft, temperatur, spannung, strom, anzahl, volumen, …)
    { id: 'brenndauer', name: 'Brenndauer', artikel: 'die', einheit: 's', icon: 'zeit' },
    // bereich: außerhalb erscheint einmal bereichText, gesperrt wird nichts
    { id: 'glas', name: 'Glasvolumen', artikel: 'das', einheit: 'ml', icon: 'volumen', bereich: [50, 5000], bereichText: 'Volumen in Millilitern?' },
    { id: 'docht', name: 'Dochtlänge', artikel: 'die', einheit: 'mm', icon: 'laenge', bereich: [2, 20], bereichText: 'Länge in Millimetern?' },
    // bereichVariiert, bereichVariiertText: eigener Bereich, wenn die Größe verändert statt konstant gehalten wird
    // text: true, wenn der konstante Wert ein Wort ist. Solche Größen können nicht verändert werden (keine Achse)
    { id: 'sorte', name: 'Kerzensorte', artikel: 'die', einheit: '', icon: 'material', text: true, beispiel: 'z. B. Teelicht' },
  ],
  messgroesse: 'brenndauer',     // id der gemessenen Größe

  fragen: [                      // id = die Größe, die verändert wird
    { id: 'glas', text: 'Beeinflusst das Glasvolumen die Brenndauer?' },
    { id: 'docht', text: 'Beeinflusst die Dochtlänge die Brenndauer?' },
  ],

  messung: {
    ablesung: 1,                 // Unsicherheit einer Messung in der Einheit der Messgröße (Fehlerbalken, „nachmessen?“)
    stellen: 1,                  // Nachkommastellen des Mittelwerts
    // teiler: { wort: 'Schwingungen', wahl: [5, 10, 20], start: 10 }, eingabe: 'Zeit für {n} Schwingungen', einheit: 's',
    //                           // wenn mehrere Vorgänge zusammen gemessen werden, siehe fadenpendel.js
    // verlauf: false,           // bei Kurven mit Knick (z. B. Sieden): nur Wiederholungen vergleichen; auch je Frage möglich
  },
  mindestpunkte: 4,              // so viele verschiedene Werte bis zum Ergebnis

  sicherheit: 'Haare zurück, Papier weg.', // weglassen, wenn nichts zu beachten ist; steht vor und auf der Freigabe

  tipps: [                       // hinter dem „?“, höchstens drei; bild: Icon-Name
    { text: 'Stoppen, sobald das Glas steht', bild: 'zeit' },
    { text: 'Glas vor jeder Messung lüften', bild: 'volumen' },
  ],
};
