// Links zu einer Datei in Google Drive. Die Datei muss auf
// "Jeder mit dem Link kann ansehen" freigegeben sein.

/**
 * Datei-ID aus einem Drive-Link holen. Nimmt auch die reine ID an.
 * z. B. "https://drive.google.com/file/d/1AbC.../view?usp=sharing" -> "1AbC..."
 */
export function driveId(wert: string) {
  const text = wert.trim();
  const treffer = text.match(/\/d\/([\w-]{10,})/) ?? text.match(/[?&]id=([\w-]{10,})/);
  return treffer ? treffer[1] : text;
}

/** Direkter Download der Datei */
export const driveDownload = (id: string) =>
  `https://drive.google.com/uc?export=download&id=${id}`;

/** Ansicht im Drive-Viewer (neuer Tab) */
export const driveAnsicht = (id: string) => `https://drive.google.com/file/d/${id}/view`;

/** Vorschaubild der ersten Seite, erzeugt von Google */
export const driveVorschaubild = (id: string, breite = 800) =>
  `https://drive.google.com/thumbnail?id=${id}&sz=w${breite}`;
