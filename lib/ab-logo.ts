import { readFile } from "node:fs/promises";
import { join } from "node:path";

// The AB mark as a data URL, for the generated favicon and share images.
export async function abLogo() {
  const buf = await readFile(join(process.cwd(), "public/logos/ab.png"));
  return `data:image/png;base64,${buf.toString("base64")}`;
}
