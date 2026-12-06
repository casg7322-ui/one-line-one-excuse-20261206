// One Line, One Excuse: a single sentence excusing another delay,
// funny and believable, landing in one breath.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "We're delaying again because the villagers filed 400 bug reports about the hero entering their houses, and our QA lead just signed the oldest one: 'Hero keeps entering my house. Please advise.'";

const charCount = [...excuse].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`Excuse must be 1-200 characters, got ${charCount}`);
}
if (excuse.trim().length === 0) {
  throw new Error("Excuse must not be whitespace only");
}
// Per-brief checks: one sentence, one line, and it must actually be an
// excuse for a delay, with the studio's own QA lead siding against the
// hero, rather than a description of the game.
if (excuse.includes("\n")) {
  throw new Error("Excuse must be a single line");
}
if (!/delay/i.test(excuse)) {
  throw new Error("Excuse must name the delay it is excusing");
}
if (!/QA lead just signed/i.test(excuse)) {
  throw new Error("Excuse must carry the QA lead siding with the villagers");
}
const beforeQuote = excuse.split("oldest one:")[0];
const enders = beforeQuote.match(/[.!?](?=\s|$)/g) ?? [];
if (enders.length !== 0 || !excuse.endsWith(".'")) {
  throw new Error("Excuse must be one sentence ending with the quoted bug report");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
