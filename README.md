# EXAMEN

Alte Arbeiten und Tests zum Lernen, sortiert nach Klasse, Fach und Aufgabentyp, mit Stichwortsuche.

**Stack:** [Astro](https://astro.build) (statische Seite) · Firebase Realtime Database (Angaben zu den Arbeiten) · Google Drive (PDFs) · Cloudflare Pages (Hosting)

## Entwicklung

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # baut die Seite nach dist/
npm run check    # Typprüfung
```

Die Arbeiten werden beim Start bzw. beim Bauen aus Firebase geladen. Nach Änderungen in Firebase den Dev-Server neu starten. Eine andere Datenbank lässt sich über `FIREBASE_DB_URL` in einer `.env` angeben (siehe `.env.example`).

## Struktur

```
src/
  content.config.ts      Schema für die Arbeiten
  lib/firebase-loader.ts lädt die Arbeiten beim Bauen aus Firebase
  lib/drive.ts           Download-, Ansichts- und Vorschaulinks aus der Drive-Datei-ID
  data/filter.ts         Klassen, Fächer, Aufgabentypen (Filterwerte)
  components/            Header, Footer, Suchleiste, Karten, Kästchen-Hintergrund
  pages/                 index (Startseite), arbeiten (Liste mit Filtern), arbeiten/[id] (Detailseite)
prototypes/              alte HTML-Entwürfe
```

## Eine Arbeit hinzufügen

1. **PDF in Google Drive hochladen** (Team-Account) und freigeben: *Teilen → Allgemeiner Zugriff → Jeder mit dem Link → Betrachter*. Den Link kopieren.
2. **In Firebase eintragen:** Realtime Database → unter `arbeiten` einen neuen Eintrag anlegen. Der Schlüssel wird die Adresse der Detailseite, z. B. `mathe-8-lineare-funktionen` → `/arbeiten/mathe-8-lineare-funktionen`. Nur Kleinbuchstaben, Zahlen und Bindestriche.

```json
{
  "titel": "Lineare Funktionen",
  "klasse": 8,
  "fach": "mathe",
  "typ": "arbeit",
  "lehrer": "Fr. Becker",
  "jahr": 2025,
  "seiten": 2,
  "drive": "https://drive.google.com/file/d/1AbC.../view?usp=sharing",
  "hinzugefuegt": "2026-12-01"
}
```

3. **Seite neu bauen lassen:** den Deploy Hook von Cloudflare Pages aufrufen (oder einen Commit pushen). Nach etwa einer Minute ist die Arbeit online.

- `klasse`: 5 bis 13 (11 = EF, 12 = Q1, 13 = Q2), als Zahl ohne Anführungszeichen
- `fach` und `typ`: erlaubte Werte stehen in `src/data/filter.ts`
- `drive`: der ganze Freigabelink oder nur die Datei-ID
- `lehrer` ist optional

Ein fehlerhafter Eintrag wird beim Bauen übersprungen und im Build-Log gemeldet, die restliche Seite geht trotzdem online.

**Vor dem Veröffentlichen:** Einwilligung der Lehrkraft einholen, Namen und Noten von Schüler*innen schwärzen.

## Firebase-Regeln

Lesen darf jede*r (die Daten sind öffentlich), schreiben nur über die Firebase-Konsole:

```json
{
  "rules": {
    ".read": false,
    ".write": false,
    "arbeiten": {
      ".read": true
    }
  }
}
```
