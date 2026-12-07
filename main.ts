// The Worst Sentence in a Code Review
// make.fun entry — writes the sentence to stdout and to $MAKEFUN_OUTPUT_DIR/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

// Gate: one line, not only whitespace.
const SENTENCE =
  "The tests pass, which is impressive, because nothing in this diff suggests you knew what the tests were testing.";

const text = SENTENCE.endsWith("\n") ? SENTENCE : SENTENCE + "\n";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, text, "utf8");
process.stdout.write(text);
// Entry is one line: no extra output, no setup, no explanation.
