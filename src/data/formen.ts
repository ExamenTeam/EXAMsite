// Pixel-Vorlagen für die Formen aus Vierecken (siehe components/PixelForm.astro).
// "#" = Viereck, "." = leer. Neue Formen einfach hier ergänzen.

export const FORMEN = {
  stern: [
    ".....#.....",
    "....###....",
    "....###....",
    "###########",
    ".#########.",
    "..#######..",
    "..#######..",
    ".####.####.",
    ".###...###.",
    "##.......##",
  ],
  dreieck: [
    "....#....",
    "...###...",
    "...###...",
    "..#####..",
    "..#####..",
    ".#######.",
    ".#######.",
    "#########",
  ],
  raute: [
    "....#....",
    "...###...",
    "..#####..",
    ".#######.",
    "#########",
    ".#######.",
    "..#####..",
    "...###...",
    "....#....",
  ],
} as const;

export type Form = keyof typeof FORMEN;

// Kräftige Farben für die Formen, gut sichtbar im Light und Dark Mode
export const FORM_FARBEN = {
  lavender: "#8b7bff",
  mint: "#34d399",
  peach: "#ff8a65",
  sky: "#4da3ff",
  butter: "#f5b800",
} as const;

export type FormFarbe = keyof typeof FORM_FARBEN;

/** Seitenverhältnis einer Form (Breite / Höhe) */
export const formVerhaeltnis = (form: Form) =>
  FORMEN[form][0].length / FORMEN[form].length;

/**
 * Die Form als SVG-Daten-URL aus einzelnen Vierecken, z. B. für CSS-Masken.
 * luecke: Abstand zwischen den Vierecken (Anteil einer Zelle).
 */
export function formSvg(form: Form, luecke = 0.1) {
  const raster = FORMEN[form];
  const g = 1 - luecke;
  const o = luecke / 2;
  let rects = "";
  raster.forEach((zeile, y) => {
    [...zeile].forEach((c, x) => {
      if (c === "#") rects += `<rect x="${x + o}" y="${y + o}" width="${g}" height="${g}"/>`;
    });
  });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${raster[0].length} ${raster.length}" shape-rendering="crispEdges">${rects}</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
