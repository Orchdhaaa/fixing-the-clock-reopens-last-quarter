import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I faked that timestamp as a temporary unblock for one test; finance now closes the month on it, so fixing the clock reopens last quarter.";

function checkedEntry(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${trimmed.length}`);
  }
  if (trimmed.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  return trimmed + "\n";
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), checkedEntry(line), "utf8");
