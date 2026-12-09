// Small Refactor, 214 Files, One Line — make.fun entry.
// Writes one single-line commit message to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: no randomness, no network, no clock, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "refactor: delete 3 lines of dead code; it took 214 files, 2 quiet hours, and 1 merge conflict that now reviews my PRs for a living";

// Gate guard: the kit scores /output/entry.txt valid only at 1-140 UTF-8
// characters, a single line, not only whitespace. Refuse to write anything
// that would fail the gate instead of shipping an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry is ${ENTRY.length} characters, gate needs 1-140`);
}
if (ENTRY.includes("\n") || ENTRY.trim().length === 0) {
  throw new Error("entry must be one non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
