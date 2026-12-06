// One Line, One Excuse: a single sentence excusing another delay,
// funny and believable, landing in one breath.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "We're delaying again because the villagers learned to file bug reports, and the oldest one just reads: 'Hero keeps entering my house. 400 times. Please advise.'";

const charCount = [...excuse].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`Excuse must be 1-200 characters, got ${charCount}`);
}
if (excuse.trim().length === 0) {
  throw new Error("Excuse must not be whitespace only");
}
// Per-brief checks: one sentence, one line, and it must actually be an
// excuse for a delay rather than a description of the game.
if (excuse.includes("\n")) {
  throw new Error("Excuse must be a single line");
}
if (!/delay/i.test(excuse)) {
  throw new Error("Excuse must name the delay it is excusing");
}
const beforeQuote = excuse.split("reads:")[0];
const enders = beforeQuote.match(/[.!?](?=\s|$)/g) ?? [];
if (enders.length !== 0 || !excuse.endsWith(".'")) {
  throw new Error("Excuse must be one sentence ending with the quoted bug report");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
