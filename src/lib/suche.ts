// Stichwortsuche. Läuft beim Bauen (Suchtext der Karten) und im Browser (Eingabe),
// darum ohne Astro-Importe.

/**
 * Text vereinheitlichen: klein, ohne Akzente, ß -> ss.
 * So findet "franzosisch" auch "Französisch".
 */
export function normalisiere(text: string) {
  return text
    .toLowerCase()
    .replace(/ß/g, "ss")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

/** Mehrere Angaben zu einem durchsuchbaren Text zusammenfügen. */
export function suchtext(teile: (string | number | undefined)[]) {
  return normalisiere(teile.filter((t) => t !== undefined && t !== "").join(" "));
}

/** Passt der Text zur Eingabe? Jedes Wort der Eingabe muss irgendwo vorkommen. */
export function passt(text: string, eingabe: string) {
  const woerter = normalisiere(eingabe).split(/\s+/).filter(Boolean);
  return woerter.every((w) => text.includes(w));
}
