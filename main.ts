import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, at most 199 characters: the expired-session notice,
// rewritten to hurt. The beats stack — it died 14 minutes ago,
// autosave betrayed you by silence, 900 words and the one good
// paragraph are gone — and the punchline lands on the final words.
const entry =
  "Your session expired 14 minutes ago; autosave said nothing while you typed 900 words, including the one good paragraph, into a corpse. Please log in again and repeat yourself to the living.";

if (entry.length < 1 || entry.length > 199 || entry.includes("\n")) {
  throw new Error(`entry must be one line of 1-199 characters, got ${entry.length}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`${entry.length} characters`);
console.log(entry);
