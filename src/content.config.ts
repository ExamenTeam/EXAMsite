import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { FAECHER, KLASSEN, TYPEN, keysOf } from "./data/filter";
import { firebaseLoader } from "./lib/firebase-loader";
import { driveId } from "./lib/drive";

// Ein Eintrag pro Arbeit in der Firebase Realtime Database unter "arbeiten".
// Der Schlüssel des Eintrags wird die Adresse der Detailseite (/arbeiten/<schlüssel>).
// Das PDF liegt in Google Drive, hier steht nur der Freigabelink oder die Datei-ID.
const arbeiten = defineCollection({
  loader: firebaseLoader("arbeiten"),
  schema: z.object({
    titel: z.string(),
    klasse: z
      .number()
      .int()
      .min(KLASSEN[0])
      .max(KLASSEN[KLASSEN.length - 1]),
    fach: z.enum(keysOf(FAECHER)),
    typ: z.enum(keysOf(TYPEN)),
    lehrer: z.string().optional(),
    jahr: z.number().int(),
    seiten: z.number().int().positive(),
    drive: z.string().min(10).transform(driveId),
    hinzugefuegt: z.coerce.date(),
  }),
});

export const collections = { arbeiten };
