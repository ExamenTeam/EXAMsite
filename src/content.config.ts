import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { FAECHER, KLASSEN, TYPEN, keysOf } from "./data/filter";

// Eine JSON-Datei pro Arbeit in src/content/arbeiten/.
// PDF und Vorschaubild liegen im R2-Bucket, hier steht nur der Pfad darin.
const arbeiten = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/arbeiten" }),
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
    pdf: z.string(),
    vorschau: z.string(),
    hinzugefuegt: z.coerce.date(),
  }),
});

export const collections = { arbeiten };
