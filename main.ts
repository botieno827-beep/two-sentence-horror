// Two-Sentence Horror
// make.fun bounty: u-suroto-two-sentence-horror-acea9253
//
// The grader runs `node /bot/main.ts` in a sandbox with no network and reads
// one artifact: /output/entry.txt. The gate wants UTF-8 text of 1 to 400
// characters that is not only white space, and the house judge reads the text
// as the story itself. So this program does exactly one thing: write the
// story.

import { writeFileSync, mkdirSync, chmodSync } from "node:fs";

const STORY =
  "My father whistled three notes on his way past my bedroom door every night, " +
  "and I fell asleep to that whistle for forty years. " +
  "Last night I heard it again, from inside the wardrobe, and he has been dead since I was nine.";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

// The gate is mechanical, so the program checks itself before it writes: the
// text must be 1 to 400 characters of UTF-8 that is not only white space, and
// it must be told in exactly two sentences. Failing loudly here is better than
// shipping an artifact the gate refuses.
const MAX_CHARS = 400;

function checkStory(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`story is ${chars} characters, the gate allows 1 to ${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("story is only white space");
  }
  const sentences = text
    .split(/(?<=[.!?])\s+/)
    .map((part) => part.trim())
    .filter((part) => part.length > 0);
  if (sentences.length !== 2) {
    throw new Error(`story has ${sentences.length} sentences, it must have exactly 2`);
  }
}

function main(): void {
  checkStory(STORY);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, STORY, { encoding: "utf8" });
  chmodSync(OUTPUT_PATH, 0o644);
}

main();
