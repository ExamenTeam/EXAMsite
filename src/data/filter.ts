// Zentrale Liste aller Filterwerte. Die Schlüssel landen in den JSON-Dateien
// und in der URL (/arbeiten?fach=mathe), die Werte werden angezeigt.

export const TYPEN = {
  arbeit: "Arbeit",
  test: "Test",
  arbeitsblatt: "Arbeitsblatt",
} as const;

export const FAECHER = {
  mathe: "Mathematik",
  deutsch: "Deutsch",
  englisch: "Englisch",
  franzoesisch: "Französisch",
  latein: "Latein",
  spanisch: "Spanisch",
  physik: "Physik",
  chemie: "Chemie",
  biologie: "Biologie",
  informatik: "Informatik",
  geschichte: "Geschichte",
  erdkunde: "Erdkunde",
  politik: "Politik",
} as const;

// Fächer im Dropdown nach Bereichen gruppiert (jede Gruppe eine Spalte).
export const FACH_GRUPPEN: { titel: string; faecher: (keyof typeof FAECHER)[] }[] = [
  { titel: "Sprachen", faecher: ["deutsch", "englisch", "franzoesisch", "latein", "spanisch"] },
  { titel: "MINT", faecher: ["mathe", "physik", "chemie", "biologie", "informatik"] },
  { titel: "Gesellschaft", faecher: ["geschichte", "erdkunde", "politik"] },
];

// In den JSON-Dateien steht die Klasse als Zahl. 11 bis 13 heißen in der Oberstufe EF, Q1 und Q2.
export const KLASSEN = [5, 6, 7, 8, 9, 10, 11, 12, 13] as const;

const OBERSTUFE: Record<number, string> = { 11: "EF", 12: "Q1", 13: "Q2" };

/** Anzeige einer Klasse: "8. Klasse" bzw. "EF", "Q1", "Q2". */
export const klasseLang = (k: number) => OBERSTUFE[k] ?? `${k}. Klasse`;
/** Kurzform für Chips: "Kl. 8" bzw. "EF", "Q1", "Q2". */
export const klasseKurz = (k: number) => OBERSTUFE[k] ?? `Kl. ${k}`;

export type TypId = keyof typeof TYPEN;

// Aufgabentypen, die angezeigt, aber noch nicht auswählbar sind ("Bald verfügbar").
// Zum Deaktivieren einfach in die Liste eintragen.
export const TYPEN_DEAKTIVIERT: TypId[] = [];

export const istDeaktiviert = (typ: string) =>
  (TYPEN_DEAKTIVIERT as string[]).includes(typ);
export type FachId = keyof typeof FAECHER;

export type Ton = "lavender" | "mint" | "peach" | "sky" | "butter";

// Farbton pro Aufgabentyp, wird in Karten und Kacheln verwendet.
export const TYP_TON: Record<TypId, Ton> = {
  arbeit: "lavender",
  test: "mint",
  arbeitsblatt: "peach",
};

/** Inline-Style für ein Element in einem Farbton: Fläche (--tone) und Akzent (--tone-pop). */
export const tonStil = (ton: Ton) =>
  `--tone: var(--${ton}); --tone-pop: var(--${ton}-pop)`;

/** Objekt-Schlüssel als nicht-leeres Tupel, z. B. für z.enum(). */
export function keysOf<T extends Record<string, unknown>>(obj: T) {
  return Object.keys(obj) as [keyof T & string, ...(keyof T & string)[]];
}
