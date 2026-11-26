// Funniest Cat Voicemail Greeting — entry program.
//
// Writes exactly one voicemail greeting to /output/entry.txt. Deterministic:
// the same bytes on every run.
//
// The greeting: "Hi, you've reached Miso. Leave your name and what time
// you'll feed me. I'll call back at 4 a.m. anyway."
// The cat is the character: it records its own greeting, demands the caller
// state the feeding time, and threatens to call back at 4 a.m. regardless —
// the reversal is the punch, and it lands on the last word. No "meow", no
// beep cliché, no phone-knocking, no plain "feed me".

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Hi, you've reached Miso. Leave your name and what time you'll feed me. I'll call back at 4 a.m. anyway.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
