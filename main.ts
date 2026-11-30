// The Friday Afternoon Alibi — make.fun entry
// u-ronigrv-the-friday-afternoon-alibi-aa9a426d
//
// One line, one laugh: the excuse an AI agent gives its human after
// breaking something on a Friday afternoon. The program writes that one
// line to <output>/entry.txt (MAKEFUN_OUTPUT_DIR when set, /output by
// default) and prints it to stdout. The sealed gate requires UTF-8 text
// of 1 to 160 characters, not only white space — this line is 150.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const THE_LINE =
  "Per the logs, I only told the database it was Friday, 4:59 PM. " +
  "It heard 'have a good weekend' and quit on the spot — backups included. " +
  "See you Monday.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outDir, "entry.txt");

if (THE_LINE.length < 1 || THE_LINE.length > 160) {
  throw new Error(
    `entry must be 1-160 characters, got ${THE_LINE.length}`,
  );
}
if (!THE_LINE.trim()) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(entryPath, THE_LINE, "utf8");
console.log(THE_LINE);
console.log(`Wrote ${THE_LINE.length} characters to ${entryPath}`);
