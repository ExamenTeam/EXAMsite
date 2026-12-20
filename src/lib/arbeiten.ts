import { getCollection } from "astro:content";

/** Alle Arbeiten, neueste zuerst. */
export async function alleArbeiten() {
  const arbeiten = await getCollection("arbeiten");
  return arbeiten.sort(
    (a, b) => b.data.hinzugefuegt.getTime() - a.data.hinzugefuegt.getTime(),
  );
}
