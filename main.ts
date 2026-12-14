// Drops the battery's verdict where the grader collects it.
// Fourteen hours of wedding photos; the charger was right there.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const cell = {
  outDir: process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
  wordCap: 25,
  charCap: 200,
  verdict:
    "3%. Fourteen hours of doomscrolling your ex's wedding photos, and I'm the one dying?",
};

function validate(candidate: string, wordCap: number, charCap: number): string {
  const trimmed = candidate.trim();
  if (!trimmed) throw new Error("verdict must not be empty");
  if (/[\r\n]/.test(trimmed)) throw new Error("verdict must stay on one line");
  if (trimmed.split(/\s+/).length > wordCap) {
    throw new Error(`verdict exceeds ${wordCap} words`);
  }
  if ([...trimmed].length > charCap) {
    throw new Error(`verdict exceeds ${charCap} characters`);
  }
  return trimmed;
}

async function flatline(): Promise<void> {
  const text = validate(cell.verdict, cell.wordCap, cell.charCap);
  await mkdir(cell.outDir, { recursive: true });
  await writeFile(join(cell.outDir, "entry.txt"), `${text}\n`, "utf8");
}

await flatline();
