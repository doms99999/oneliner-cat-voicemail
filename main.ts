// Funniest Cat Voicemail Greeting — entry program.
//
// Writes exactly one voicemail greeting to /output/entry.txt. Deterministic:
// the same bytes on every run.
//
// The greeting: "Hi, you've reached Miso. Leave your name and what time
// you'll feed me. I'll call back at 4 a.m. anyway."
//
// Why the line is the joke: the cat is the character, not the owner talking
// about a cat. It records its own greeting, then demands the caller state
// the feeding time — the cat is running the voicemail, not the human. The
// punch is a reversal that lands on the last word: the cat will call *you*
// back, at 4 a.m., the hour cats actually demand food. That is the most
// cat-specific ritual there is, and it works spoken aloud in the few seconds
// a caller waits: setup, demand, then the 4 a.m. threat. No "meow", no beep
// cliché, no phone-knocking, no plain "feed me".

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry, as one named constant: the whole joke lives here, so any
// future edit touches exactly one string and cannot drift the output.
const GREETING =
  "Hi, you've reached Miso. Leave your name and what time you'll feed me. I'll call back at 4 a.m. anyway.";

// The competition gate: 1–120 characters, not only whitespace.
const MAX_LENGTH = 120;
const OUTPUT_PATH = "/output/entry.txt";

// Validate first, write second: a too-long greeting, a blank one, or
// trailing whitespace would all fail the gate or leave the caller hearing
// a dangling pause — so the program refuses to emit them instead of
// writing a bad entry.
function validateGreeting(line: string): void {
  if (line.length < 1 || line.length > MAX_LENGTH) {
    throw new Error(
      `greeting is ${line.length} chars, outside the 1–${MAX_LENGTH} gate`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("greeting must not be only whitespace");
  }
  if (line !== line.trimEnd()) {
    throw new Error("greeting must not end with trailing whitespace");
  }
}

// Determinism self-check: what was written must be byte-identical to what
// was validated, so a run can never silently emit a different entry.
function writeGreeting(line: string): void {
  validateGreeting(line);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, line, "utf8");
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== line) {
    throw new Error("written entry differs from the greeting");
  }
}

writeGreeting(GREETING);
