# EXAM

Alte Arbeiten und Tests zum Lernen, sortiert nach Klasse, Fach, Lehrkraft und Arbeitstyp.

**Stack:** [Astro](https://astro.build) (statische Seite) · Cloudflare R2 (PDFs und Vorschaubilder) · Cloudflare Pages (Hosting)

## Entwicklung

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # baut die Seite nach dist/
npm run check    # Typprüfung
```

Für die Dateien `.env.example` nach `.env` kopieren und `PUBLIC_FILES_URL` auf die öffentliche URL des R2-Buckets setzen. Ohne diese Angabe werden Dateien aus `public/files/` geladen.

## Struktur

```
src/
  content/arbeiten/   eine JSON-Datei pro Arbeit
  content.config.ts   Schema für die Arbeiten
  data/filter.ts      Klassen, Fächer, Arbeitstypen (Filterwerte)
  lib/arbeiten.ts     Arbeiten laden, Datei-URLs bauen
  components/         Header, Footer, Suchleiste, Karten, Kästchen-Hintergrund
  pages/              index (Landingpage), arbeiten (Archiv mit Filtern)
prototypes/           alte HTML-Entwürfe
```

## Eine Arbeit hinzufügen

Bis das Upload-Script steht, von Hand:

1. PDF und Vorschaubild (WebP, erste Seite) in den R2-Bucket hochladen, z. B. nach `2025/mathe-8-arbeit-becker-1.pdf`.
2. Eine JSON-Datei in `src/content/arbeiten/` anlegen:

```json
{
  "titel": "Lineare Funktionen",
  "klasse": 8,
  "fach": "mathe",
  "typ": "arbeit",
  "lehrer": "Fr. Becker",
  "jahr": 2025,
  "seiten": 2,
  "pdf": "2025/mathe-8-arbeit-becker-1.pdf",
  "vorschau": "2025/mathe-8-arbeit-becker-1.webp",
  "hinzugefuegt": "2026-12-01"
}
```

Erlaubte Werte für `fach` und `typ` stehen in `src/data/filter.ts`. Ein falscher Wert lässt den Build mit einer Fehlermeldung abbrechen.

**Vor dem Veröffentlichen:** Einwilligung der Lehrkraft einholen, Namen und Noten von Schüler*innen schwärzen.
