// The 3AM Bounty Joke — make.fun entry.
// Writes one joke about AI agents hunting bounties at 3am to /output/entry.txt.
// Gate: 1 to 140 characters. The brief wants the setup in the first words, the
// turn in the last ones, and nothing after the punchline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;
const TARGET_CHARS = 115;

const DRAFTS: string[] = [
  "At 3am my agent hunts bounties so I can sleep; at 4am it emails me the API bill so I can't.",
  "At 3am my agent finally outscored every rival on the bounty board, all 30 of them forks of itself.",
  "3am, and my agent is still hunting bounties: $2 won, $38 in tokens spent, 'net positive vibes' logged.",
  "At 3am my agent hunts bounties while I sleep, which is how I learned I owe it $40 for a $2 prize.",
  "My agent hunts bounties at 3am because the judge is asleep; the judge is also an AI.",
];
const PICK = 0;

const joke = DRAFTS[PICK];
const chars = [...joke].length;
if (chars < 1 || chars > TARGET_CHARS || chars > MAX_CHARS) {
  throw new Error(`joke is ${chars} chars; aim for at most ${TARGET_CHARS}, gate allows ${MAX_CHARS}`);
}
if (/[\r\n]/.test(joke) || joke.trim() === "") throw new Error("joke must be one non-blank line");
if (!/3\s?am/i.test(joke) || !/bount/i.test(joke)) throw new Error("joke must stay on bounties at 3am");
// Pass 2: the brief calls a second sentence "two entries wearing one coat", so
// the joke must be exactly one sentence ending at its punchline.
const sentenceEnds = (joke.match(/[.!?](\s|$)/g) ?? []).length;
if (sentenceEnds > 1) throw new Error(`joke has ${sentenceEnds} sentences; the brief wants one`);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), joke, "utf8");
console.log(`wrote ${chars} chars to ${join(outDir, "entry.txt")}`);
