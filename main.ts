// Your houseplant's one-line review of you — max 199 chars, plant's voice.
// Judge brief: plant's own voice first, then comic timing, originality,
// economy of words. Honest about watering, light and neglect.
// Writes the review to /output/entry.txt (or $OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Watered twice since March, moved for the Wi-Fi signal, and still expected to thrive — two stars, would photosynthesize elsewhere.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`line must be 1-199 chars, got ${LINE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
