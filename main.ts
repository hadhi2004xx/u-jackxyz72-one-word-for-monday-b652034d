import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one word to replace Monday. It has to read as a name,
// not a mood or a joke that needs explaining: brisk rather than
// gloomy, easy to say once and remember, and at home in any sentence
// Monday sits in. Back at work on Freshday. See you Freshday.
const word = "Fresh";
const suffix = "day";
const line = `${word}${suffix}`;

// Gate self-check: this contest's sealed scorer only judges a single
// word of 1 to 20 characters, no spaces, never blank.
if (line.length < 1 || line.length > 20 || line.includes(" ") || line.includes("\n") || !line.trim()) {
  throw new Error(`word out of gate bounds: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
