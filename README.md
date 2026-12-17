# Alle Lügen

Eine React-App für das Partyspiel „Alle Lügen! Weihnachtsedition.


[Game on Github](https://tnxec2.github.io/game_everyone_lies/)

## Spielablauf

1. Sprache auswählen: Deutsch, Russisch oder English.
2. Anzahl der Spieler auswählen.
3. Fragen aus der passenden Datei laden.
4. Fragen automatisch mischen.
5. Für jede Frage wird der nächste Spieler angezeigt.
6. Mit **Pass** erhält der aktuelle Spieler einen Punkt.
7. Mit **Ne** erhält der aktuelle Spieler keinen Punkt.
8. Nach allen Fragen wird der finale Spielstand angezeigt.

Jeder Spieler erhält beim Start eine zufällige Farbe aus einer
vordefinierten Farbpalette. Diese Farbe wird für den aktuellen Spieler und
seinen Eintrag im Spielstand verwendet.

## Frage-Dateien

Die Fragen liegen im Ordner `public/data/`:

- `data_de.txt` – Deutsch
- `data_ru.txt` – Russisch
- `data_en.txt` – English

Eine Frage steht pro Zeile. Leerzeilen werden beim Laden ignoriert.

## Entwicklung

Voraussetzungen:

- Node.js
- npm

Abhängigkeiten installieren:

```bash
npm install
```

Entwicklungsserver starten:

```bash
npm run dev
```

Produktionsbuild erstellen:

```bash
npm run build
```

Code prüfen:

```bash
npm run lint
```

## Technik

- React
- TypeScript
- Vite
