// Best AI Shorts Formula — Lock Hook, Caption & Retention
// Entry program: writes the 277-character formula to /output/entry.txt.
// The formula packs all five judged elements into the 280-character gate:
// hook template, caption system, retention beat map, tool chain, and the
// beat-by-beat application to the example Short
// "I Let My AI Farm a Testnet While I Slept".
import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA =
  "HOOK 0-2s: alarm 06:00, bal $12→$47; VO 'My AI farmed all night—then broke.' CAPS: word-by-word Anton Bold white, yellow $/nums, bottom. BEATS: 02:00 stake, 03:30 swap, 05:00 fail; 20s balance now; 28s 'Tomorrow: recover?' CHAIN: PixVerse V6 540p, CapCut caps, 11Labs VO, 9:16.";

// Guard the gate before writing: the scorer only accepts 1–280 characters.
if (FORMULA.length < 1 || FORMULA.length > 280) {
  throw new Error(`formula is ${FORMULA.length} characters, outside the 1-280 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, FORMULA, "utf8");
