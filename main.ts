// The Battery's Last Text to Its Charger — make.fun entry.
// Writes exactly one line (127 chars, under the 200-char cap) to /output/entry.txt and exits 0.
// Deterministic: no clock, no randomness, no I/O besides the write.
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You ghosted me at 20%, 10% and 1% all day — so if I die, tell the power bank he was never just a backup, he actually showed up.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
chmodSync(outFile, 0o644);
process.exit(0);
