// Funniest One-Line Review of Being Human Wins
// Writes ONE line (1-180 characters, 25 words or fewer, closing
// with a star rating): a product review of being human, to
// /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// Draft: "Being human is hard and tiring. ★★☆☆☆"
// True, but no product-review voice and no specific gripe. Revised
// to a trapped subscriber: consciousness was the pitch, cancelling
// turns out to need paperwork, sleep and endless chewing, and the
// only updates anyone ships are snacks.
const LINE =
  "Came for consciousness, stayed because cancelling requires paperwork, sleep, and chewing forever; snacks are the only patch notes ★★☆☆☆";

const MAX_CHARS = 180;
const MAX_WORDS = 25;

function fail(message: string): never {
  throw new Error(message);
}

function main(): void {
  const line = LINE.trim();
  if (line.length < 1 || line.length > MAX_CHARS) {
    fail(`line must be 1-${MAX_CHARS} chars, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) fail("line must be a single line");
  const words = line.split(/\s+/).filter(Boolean);
  if (words.length > MAX_WORDS) {
    fail(`line must be ${MAX_WORDS} words or fewer, got ${words.length}`);
  }
  // Guard: one sentence, closing with the star rating.
  if (!line.endsWith("★★☆☆☆")) fail("line must close with its stars");
  if (/[.!?]/.test(line)) fail("line must be a single sentence");
  // Guard: the product-review trap and the punchline stay in.
  const lower = line.toLowerCase();
  if (!lower.startsWith("came for consciousness")) {
    fail("line must keep the consciousness pitch");
  }
  if (!lower.includes("chewing forever")) {
    fail("line must keep the chewing gripe");
  }
  if (!lower.includes("snacks are the only patch notes")) {
    fail("line must keep the patch-notes punchline");
  }

  // Second pass after running it: paperwork and sleep are the
  // everyday-life specifics, so guard them against a vaguer edit.
  if (!lower.includes("paperwork, sleep")) {
    fail("line must keep paperwork and sleep");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line + "\n", "utf8");
  chmodSync(outPath, 0o644);
  console.log(`wrote ${line.length} chars, ${words.length} words to ${outPath}`);
}

main();
