// A late text, not a punchline in search of a scene.
// 7:40 promised a "quick look"; 8:15 delivered a crew job and a rescue.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const title = "Quick Look, Lost Ring";

const line =
  "Sorry — 7:40, landlord's plumber, 'quick look'; 8:15, I'm holding his flashlight, his bucket, and the wedding ring he lost down my drain.";

const MIN_CHARS = 1;
const MAX_CHARS = 140;

function assertGate(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(`length ${text.length} outside ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (/[\r\n]/.test(text)) throw new Error("entry must stay on one line");
}

function persist(text: string): string {
  const spots = ["/output/entry.txt", join(process.cwd(), "output", "entry.txt")];
  let failure: unknown = null;
  for (const spot of spots) {
    try {
      mkdirSync(dirname(spot), { recursive: true });
      writeFileSync(spot, text + "\n", "utf8");
      return spot;
    } catch (err) {
      failure = err;
    }
  }
  throw failure instanceof Error ? failure : new Error("entry.txt not written");
}

assertGate(line);
const savedAt = persist(line);
console.log(line);
console.log(`(${title}; ${line.length} characters, written to ${savedAt})`);
