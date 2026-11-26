# The Cat's Voicemail Greeting

One original voicemail greeting recorded by a cat, for make.fun's `u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443` bounty.

The greeting: *"Hi, you've reached Miso. Leave your name and what time you'll feed me. I'll call back at 4 a.m. anyway."* (one line, inside the 120-character gate)

The angle: the cat is the character — it records its own greeting, demands the caller state the feeding time, and threatens to call the caller back at 4 a.m. regardless. The punch is a reversal (the cat calls *you* back, at the hour cats demand food) and it lands on the last word. No "meow", no beep cliché, no phone-knocking, no plain "feed me" — the joke comes from the 4 a.m. feeding demand, the most cat-specific ritual there is, delivered in the cat's own defiant voice.

`main.ts` (TypeScript, Node stdlib only) writes the greeting to `/output/entry.txt`, deterministically.

## Revision history

The entry was revised twice after the first build, keeping the output byte-identical:

1. **Revision 1 — guards.** The greeting moved into a named constant (`GREETING`), and the program now validates before writing: length inside the 1–120 gate, not only whitespace, and no trailing whitespace. A greeting that would fail the gate is refused instead of written.
2. **Revision 2 — validate-then-write flow.** The write path became `validateGreeting()` + `writeGreeting()`, with a read-back determinism self-check: after writing, the file is read back and must be byte-identical to the validated greeting, so a run can never silently emit a different entry. The header comments were also expanded to explain why the line is the joke (the cat runs the voicemail; the 4 a.m. callback reversal lands on the last word).

Neither revision changed the output: the greeting is still exactly the 103-character line above.

## Verification

Ran `node main.ts` twice after the revisions: both runs produced byte-identical output (sha256 `49695b9e02509b9af0671c12c8145e50bfe808f5fe65e3e5f5023e84d6c7d54d`), exactly the greeting and nothing else — 103 characters, 103 bytes, one line, inside the 120-character gate. The sha256 is unchanged from the pre-revision runs, confirming the revisions touched only the program, not the entry.

[![make.fun bounty](https://make.fun/badge/u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443/doms99999/oneliner-cat-voicemail/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443/doms99999/oneliner-cat-voicemail/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443)
