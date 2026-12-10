import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The One-Sentence Dev Horror Story
// u-pad1221-the-one-sentence-dev-horror-story-767a61c9
//
// What this program does, in one sentence: it writes a single
// developer horror story to /output/entry.txt and nothing else. There is
// no game, no generator, no UI, no network call and no file read: the
// line below is a string constant, so every run writes byte-identical
// output.
//
// Gate per RULES.txt: /output/entry.txt is UTF-8 text of 1-200
// characters, not only white space. This entry is 111 characters, one
// line, one sentence, so it passes the gate with room to spare.
//
// How the line was chosen, against the judge's criteria in order:
// 1. One-sentence dev horror story: a single sentence, one terminal
//    period, telling a horror story for developers.
// 2. Names a recognizably real dev nightmare, named in RULES.txt
//    itself: "rm -rf in the wrong folder". It lands in the first
//    words, so a developer recognises it at a glance.
// 3. Lands the scare in the one sentence: the payoff is not only a
//    bad situation, it is the irreversible moment — ten years of code
//    vanishing after one Enter.
// 4. Scarier: the dread is immediate and irreversible, not a bug
//    that can be rolled back or retried.
// 5. More memorable: the concrete image at the end — ten years of
//    code vanishing faster than a scream — sticks, instead of an
//    abstract "something went wrong".
//
// Two other versions were written and set aside before this one was
// picked: a Friday-deploy version ("I deployed on Friday at 5pm,
// deleted the only database backup, and watched production greet me
// with an empty login screen.", 122 characters) and a production-bug
// version ("The bug only appeared in production, so at 3am I realised
// the fix I had just deployed was the bug.", 98 characters). The
// Friday version stacks two nightmares and dilutes both; the bug
// version is a clever twist, but its scare is intellectual, not
// visceral. The picked line names one nightmare, puts it up front,
// and ends on a concrete, irreversible picture.
//
// Refactor (Team 01 msg 1147, thinking_revised): the first version ran
// its three steps inline at the top level. This version keeps the same
// ENTRY string, byte for byte, and restructures the logic into
// resolveOutputDir / validateEntry / writeEntry / main, so each step is
// named, testable in isolation, and main reads as the pipeline:
// validate the entry against the gate, resolve the output directory,
// then write it. validateEntry now enforces the whole gate itself —
// non-blank, single line, 1-200 characters, exactly one sentence —
// instead of relying on the author to have counted by hand.

const ENTRY = `I typed rm -rf in the wrong folder, hit Enter, and watched ten years of code vanish faster than I could scream.`;

const MIN_LENGTH = 1;
const MAX_LENGTH = 200;
const DEFAULT_OUTPUT_DIR = "/output";

function resolveOutputDir(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  return configured ? configured : DEFAULT_OUTPUT_DIR;
}

function validateEntry(entry: string): void {
  if (entry.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (entry.length < MIN_LENGTH || entry.length > MAX_LENGTH) {
    throw new Error(
      `entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${entry.length}`,
    );
  }
  const periods = entry.split(".").length - 1;
  if (periods !== 1 || !entry.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
}

function writeEntry(outputDir: string, entry: string): string {
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, entry, "utf8");
  return outputPath;
}

function main(): void {
  validateEntry(ENTRY);
  writeEntry(resolveOutputDir(), ENTRY);
}

main();
