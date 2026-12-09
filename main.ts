// Small Refactor, 214 Files, One Line — make.fun entry.
// Writes one single-line commit message to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: no randomness, no network, no clock, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "refactor: delete 3 lines of dead code; it took 214 files, 2 quiet hours, and 1 merge conflict that now reviews my PRs for a living";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
