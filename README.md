# Erst denken, dann bauen

Experimentier-Assistent für Schultablets: Frage → Größen sortieren → Vermutung → Startfreigabe → Messen → Ergebnis.
Statische Seite ohne Build, ohne Server, ohne externe Bibliotheken. Stand 25.12.2026: 26 Experimente und zwei Blanko-Fassungen. Online: https://timkucz-cmyk.github.io/experimentieren/

## Links

| Link | Wirkung |
|---|---|
| `index.html` | Auswahl nach Klasse und Thema, je Kachel ein QR-Knopf |
| `#feder` | ein Experiment, Gruppe wählt die Frage |
| `#feder/kraft` | Frage vorgegeben |
| `#leer` | Blanko, Klasse 7 bis 10 |
| `#leer/sie` | Blanko ab Klasse 11: „Sie“, bis zu zwei weitere Messgrößen, freie Achsen (n, n², √n, 1/n; mit oder ohne 0) |
| `#qr`, `#qr/feder` | QR-Codes, immer mit der Online-Adresse (`ONLINE` in `app.js`) |

## Verhalten

- **Sortieren:** ziehen oder antippen (Karte, dann Feld). Falsch sortiert: 1. Versuch Denkfrage, ab dem 2. zusätzlich Bedeutung der Felder, ab dem 3. ein „?“ an den falschen Karten. Die Lösung wird nie gezeigt.
- **Freigabe:** Der grüne Schirm kommt erst mit richtiger Sortierung, Vermutung und Werten für alles Konstante.
- **Ausreißer:** „nachmessen?“, wenn Wiederholungen nicht zusammenpassen oder ein Punkt neben dem Verlauf der übrigen liegt (ab 4 Punkten). Nichts wird gelöscht oder aus der Rechnung genommen; „Stimmt so“ blendet den Hinweis aus, bis sich die Zeile ändert.
- **Ergebnis:** Die Gruppe urteilt selbst. Widerspricht das Urteil deutlich den eigenen Messwerten, erscheint „Passt das zu eurem Diagramm?“. Die App nennt nie das richtige Ergebnis.
- **Achsen** beginnen bei 0, damit Messrauschen nicht wie ein Trend aussieht. Keine Ausgleichskurve.
- **Blanko:** Die Gruppe schreibt Frage und Größen selbst. Eine Karte antippen, dann „Karte weg“, entfernt sie.
- **Tippen oder freihand:** bei Frage, Größen und eigenem Vermutungssatz (Blanko) und beim Ergebnissatz (überall), Umschalten per Stift- oder Tastatur-Knopf; beide Fassungen bleiben gespeichert. Handgeschriebene Größen brauchen ein getipptes Zeichen (z. B. `t`) für Tabelle und Achse. Sobald ein Stift schreibt, zählt die Hand nicht.
- **Sicherheit:** Der Hinweis eines Experiments steht vor der Freigabe und auf dem grünen Schirm.
- **Daten:** nur im Browser des Tablets, nach 30 Tagen gelöscht. Neuladen macht still weiter; bei neuem Scan fragt die App „Neu anfangen / Weitermachen“ (Tablet kann von einer anderen Gruppe sein). Keine Namen, keine Übertragung.

## Fachliches zum Fadenpendel

- Gestoppt werden 5, 10 oder 20 Schwingungen (Start: 10). Angenommene Unsicherheit beim Stoppen von Hand: 0,2 s, also ±0,02 s je Periodendauer bei 10 Schwingungen. Das ist der Fehlerbalken; streuen die Wiederholungen stärker, wird er länger.
- Auslenkung: als Konstante bis 10°, als veränderte Größe bis 20° ohne Hinweis. Bei 20° ist die Periodendauer 0,8 % größer als bei winzigen Winkeln, bei 40° rund 3 %.

## Neues Experiment

1. `experimente/vorlage.js` kopieren als `experimente/<id>.js` (Kleinbuchstaben, Ziffern, Bindestrich) und nach den Kommentaren darin ausfüllen.
2. Eine Zeile in `experimente/liste.js` ergänzen: `id`, `titel`, `klasse`, `thema`.
3. Im Ordner `Experimentieren` ausführen: `node test/pruefen.cjs <id>`. Es nennt, was fehlt oder nicht zusammenpasst; `!` sind nur Hinweise.
4. `index.html#<id>` im Browser ansehen, vor allem die Skizze.
5. Freiwillig: in `test/modelle.cjs` plausible Werte eintragen, dann simuliert Schritt 3 auch Messreihen, und `node test/alle.mjs <id>` spielt alles durch.

## Experimente

Auswahl nach dem Fachcurriculum Sek I (Stand Februar 2026). Es führt Physik in Klasse 7, 9 und 10 auf; für Klasse 8 steht dort nichts.

| Klasse | Experimente (`id`) |
|---|---|
| 7 | `lampenkette`, `schatten`, `lochkamera`, `reflexion`, `abkuehlen`, `erwaermen`, `magnet` |
| 9 | `gewichtskraft`, `feder`, `hebel`, `volumen-masse`, `auftrieb`, `elektromagnet`, `brechung`, `linse` |
| 10 | `widerstand`, `parallel`, `luftblase`, `schiefe-ebene`, `wagen-ziehen`, `nagel`, `flaschenzug`, `induktion`, `transformator`, `solarzelle` |
| ohne | `fadenpendel` (steht nicht im Fachcurriculum) |

**Weggelassen**
- Qualitativ, ohne veränderte und gemessene Größe: Leiter/Nichtleiter, Kurzschluss, Wärmetransport, Aggregatzustände, magnetisch/nicht magnetisch, Abschirmung, Feldlinienbilder, Elektromotor, Totalreflexion, Farbzerlegung, Lenzsche Regel, Brennstoffzelle.
- Lehrerversuche: Radioaktivität, glühelektrischer Effekt, Hochspannung.
- Anderes: Thermometer eichen (Verfahren, keine Vermutung), Kräfteaddition (geometrisch), Leistung beim Treppensteigen (braucht das Körpergewicht der Schüler:innen), Druck in Wassertiefe (Messgerät ungeklärt), Feld des geraden Leiters (zu schwach für Schülernetzgeräte).

**Fachliche Grenzen**
- Transformator: höchstens 6 V am Eingang, mindestens 300 und höchstens 1200 Windungen, also höchstens 24 V am Ausgang.
- Erwärmen: ohne „nachmessen?“ aus dem Kurvenverlauf, weil der Knick beim Sieden echt ist (`verlauf: false`); ebenso Linse, Frage Brennweite (steile Kurve).
- Reflexion und Brechung: Die Skizze zeigt nur das einfallende Licht, damit sie das Ergebnis nicht verrät.

## Dateien und Tests

`kern.js` Rechnen und Prüfen · `app.js` Ablauf · `zeichen.js` Icons, Diagramm · `hand.js` freihand · `stift.js` Striche (Kopie aus dem [Stunden-Cockpit](https://github.com/timkucz-cmyk/cockpit)) · `qr.js` QR-Code

- `node test/pruefen.cjs`: alle Experimentdateien, alle Sortierungen, simulierte Messreihen (`ZEIG=1` zeigt die Zahlen).
- `node test/kern.test.cjs`: Rechenkern, simulierte Pendel. Ein um eine Schwingung verzählter Punkt wird je nach Punktzahl in etwa 27 bis 85 % der Fälle erkannt.
- `node test/alle.mjs [id,id]`: jedes Experiment, jede Frage komplett im Browser, etwa 5 Minuten; mit zwei halben Listen gleichzeitig die Hälfte.
- `node test/blanko.mjs`: Stift, Finger, Umschalten, freie Achsen, gespeicherte Stände der ersten Fassung, Startseite.
- `node test/durchlauf.mjs`: Fadenpendel und Blanko im Detail, Diagramm unabhängig nachgerechnet.

Die Browsertests brauchen Chrome und einen lokalen Server; `ADRESSE=http://localhost:PORT/ORDNER/` stellt die Adresse ein. `BILDER=Ordner` legt Bilder ab.

Nur auf echten Tablets prüfbar: Ziehen und Schreiben mit Finger und Pencil in Safari, Bildschirmtastatur (verdeckt sie Eingaben, hat sie das Komma?), QR-Scan mit der Kamera, Lesbarkeit des grünen Schirms aus einigen Metern.

Schrift: Source Sans 3 (Adobe), [SIL Open Font License 1.1](https://openfontlicense.org/).
