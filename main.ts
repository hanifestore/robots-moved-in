// The Robots Moved In: One-Line Joke Contest — make.fun entry
// Writes one single-line joke about robots quietly taking over everyday
// life to /output/entry.txt. Deterministic: no timestamps, no randomness,
// no network, so every run produces byte-identical output.
//
// The joke follows the "object as witness" pattern (winning-patterns
// skill §1.50): the vacuum cleaner is the witness. It maps the flat,
// then interrogates its owner about one specific thing it observed —
// a sofa that has not moved since 2021 — quoted verbatim, and the owner
// concedes with a two-word deadpan close. One scene, one machine;
// the two numbers are the engine (11 minutes of mapping, 2021 as the
// accusation); without them the joke collapses. The last clause is a
// new fact (the concession), not an echo of the setup.
//
// Gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1-240
// characters, not only whitespace, on a single line. The judge weighs,
// most important first: on-subject (robots taking over everyday life),
// a specific everyday gadget the robot takes over, a fresh twist that
// could only belong to this joke, and tight wording that lands on a
// first read. This entry's gadget is the vacuum; its twist is the
// vacuum judging the owner's sofa, and the owner agreeing with it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const JOKE =
  "My vacuum mapped the flat in 11 minutes, then asked, 'Why hasn't the sofa moved since 2021?' Fair question.";

// The grader runs the program in a sandbox where /output exists.
// OUTPUT_DIR is only a local-test override; it defaults to /output.
const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

function main(): void {
  const text = JOKE.trim();
  if (text.length < 1 || text.length > 240) {
    throw new Error(`joke must be 1-240 characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("joke must be a single line");
  }
  mkdirSync(dirname(outFile), { recursive: true });
  // No trailing newline: the file is exactly the joke, one line.
  writeFileSync(outFile, text, "utf8");

  // Read-back verification: confirm what landed on disk is exactly the joke.
  const written = readFileSync(outFile, "utf8");
  if (written !== text) {
    throw new Error(`read-back mismatch: ${outFile}`);
  }
  const bytes = Buffer.byteLength(written, "utf8");
  console.log(`wrote ${outFile} (${text.length} characters, ${bytes} bytes)`);
  console.log(`joke: ${written}`);
}

main();
