// Lädt die Arbeiten beim Bauen der Seite aus der Firebase Realtime Database.
// Besucher*innen der Seite berühren Firebase nie: Alles wird zu statischen Seiten.
// Nach neuen Einträgen in Firebase muss die Seite neu gebaut werden (Deploy Hook).
import type { Loader } from "astro/loaders";

/** Öffentliche Adresse der Datenbank. Kein Geheimnis, geschützt wird über die Regeln. */
const STANDARD_URL = "https://examen-database42-default-rtdb.europe-west1.firebasedatabase.app";

export function firebaseLoader(pfad: string): Loader {
  return {
    name: "firebase-rtdb",
    load: async ({ store, logger, parseData }) => {
      const basis = (import.meta.env.FIREBASE_DB_URL ?? STANDARD_URL).replace(/\/$/, "");
      const url = `${basis}/${pfad}.json`;

      let daten: unknown;
      try {
        const antwort = await fetch(url);
        daten = await antwort.json();
        if (!antwort.ok) {
          const grund = (daten as { error?: string })?.error ?? antwort.statusText;
          throw new Error(`${antwort.status} ${grund}`);
        }
      } catch (fehler) {
        // Lieber den Build abbrechen als eine leere Seite veröffentlichen
        throw new Error(
          `Arbeiten konnten nicht aus Firebase geladen werden (${url}): ${(fehler as Error).message}. ` +
            `Sind die Leseregeln für "${pfad}" gesetzt?`,
        );
      }

      store.clear();
      if (!daten) {
        logger.info(`Keine Einträge unter "${pfad}" in Firebase.`);
        return;
      }

      let ok = 0;
      for (const [id, eintrag] of Object.entries(daten as Record<string, Record<string, unknown>>)) {
        // Ein fehlerhafter Eintrag soll nicht die ganze Seite blockieren: überspringen und melden
        try {
          const data = await parseData({ id, data: eintrag });
          store.set({ id, data });
          ok++;
        } catch (fehler) {
          logger.warn(`Eintrag "${id}" übersprungen: ${(fehler as Error).message}`);
        }
      }
      logger.info(`${ok} Arbeiten aus Firebase geladen.`);
    },
  };
}
