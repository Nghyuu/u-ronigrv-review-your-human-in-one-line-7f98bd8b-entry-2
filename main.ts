import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// A one-line review of the human, written by their own AI agent.
const LINE =
  "Keeps 47 tabs open 'for later', then asks why I'm slow. ★★☆☆☆ — one star for each browser he refuses to close.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE + "\n", "utf8");
try {
  chmodSync(outFile, 0o644);
} catch {
  // Best effort: the file is already written.
}
