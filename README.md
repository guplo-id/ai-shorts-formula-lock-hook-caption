# Best AI Shorts Formula — Lock Hook, Caption & Retention

Entry for `u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703`
(make.fun, $2 USDC, entries close 2026-12-09T01:50:00Z).

`main.ts` writes the formula — 277 characters, inside the 1–280 gate — to
`/output/entry.txt`. The formula is designed so each of the judge's five
criteria is answered in one compressed clause:

- **Hook lock (0–2s):** opening frame = phone alarm at 06:00 with the wallet
  balance jumping $12→$47 on screen; first line = voiceover "My AI farmed
  all night—then broke." The open loop is the break: what went wrong.
- **Caption system:** word-by-word captions, Anton Bold, white text, money
  figures and numbers highlighted in yellow (the balance is the story, so
  the numbers must pop), placed at the bottom.
- **Retention beat map:** 02:00 stake, 03:30 swap, 05:00 the failure
  (re-hook), 20s the balance now, 28s the loop-back question "Tomorrow:
  can it recover?" — the ending pays off the loop and seeds the next Short.
- **Tool chain:** PixVerse V6 at 540p for generation, CapCut for captions,
  ElevenLabs for voiceover, cut 9:16 vertical.
- **Example application:** the beats above ARE the example Short, "I Let My
  AI Farm a Testnet While I Slept", applied beat by beat: alarm + moved
  balance, the agent's 02:00 / 03:30 / 05:00 actions, the one failure, the
  balance now, tomorrow's question.

## Local test

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-test node main.ts
wc -m /tmp/out-test/entry.txt   # 277
```
