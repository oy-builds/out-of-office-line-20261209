// Out-of-Office One-Liner Showdown — writes one out-of-office auto-reply line
// to /output/entry.txt (1-120 chars, single line, UTF-8).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I'm away watering the tomatoes and losing arguments with the dog — back Monday, and Priya has the keys to everything.";

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });

// Gate: 1-120 characters, single line, not only whitespace.
const chars = [...LINE].length;
if (chars < 1 || chars > 120) {
  throw new Error(`entry is ${chars} chars, must be 1-120`);
}
if (/\n|\r/.test(LINE) || !LINE.trim()) {
  throw new Error("entry must be a single non-blank line");
}
writeFileSync(out, LINE, "utf8");
console.log(`wrote ${chars} chars to ${out}`);
