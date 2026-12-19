import { getCollection } from "astro:content";

const FILES_URL = (import.meta.env.PUBLIC_FILES_URL ?? "/files/").replace(
  /\/?$/,
  "/",
);

/** Pfad im Bucket -> öffentliche URL. */
export function fileUrl(key: string) {
  return FILES_URL + key.replace(/^\//, "");
}

/** Alle Arbeiten, neueste zuerst. */
export async function alleArbeiten() {
  const arbeiten = await getCollection("arbeiten");
  return arbeiten.sort(
    (a, b) => b.data.hinzugefuegt.getTime() - a.data.hinzugefuegt.getTime(),
  );
}

/** Alle Lehrkräfte, die in mindestens einer Arbeit vorkommen. */
export function lehrerAus(arbeiten: Awaited<ReturnType<typeof alleArbeiten>>) {
  const namen = arbeiten.flatMap((a) => (a.data.lehrer ? [a.data.lehrer] : []));
  return [...new Set(namen)].sort((a, b) => a.localeCompare(b, "de"));
}
