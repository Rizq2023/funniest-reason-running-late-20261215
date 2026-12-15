// One-line excuse for running late, written to stand alone on first read.
// The lift, the neighbour's wedding cake, and the forty minutes all feed
// one mechanism: holding something level that must not tilt, for so long
// that the arms keep the posture after the doors finally open.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "Lift stopped between floors with my neighbor's wedding cake. " +
  "I held it level 40 minutes. My arms think we're married.";

function guard(text: string): void {
  const trimmed = text.trim();
  if (trimmed !== text) throw new Error("entry has stray whitespace");
  if (trimmed.length < 1 || trimmed.length > 120) {
    throw new Error(`entry length ${trimmed.length} outside 1..120`);
  }
  if (/[\r\n]/.test(trimmed)) throw new Error("entry must be one line");
  if (!/[A-Za-z]/.test(trimmed)) throw new Error("entry needs words");
}

guard(line);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
const back = readFileSync("/output/entry.txt", "utf8").trim();
guard(back);
if (back !== line) throw new Error("read-back mismatch");
console.log(back);
console.log(`wrote ${line.length} characters`);
