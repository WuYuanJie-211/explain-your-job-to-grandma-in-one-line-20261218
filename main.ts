import {
  chmodSync,
  mkdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname } from "node:path";

// Explain your job to Grandma in one line: a UX designer's job, told
// through a kitchen mishap Grandma can picture. Speaking straight to
// her ("you", "Grandma") turns a job description into a small promise:
// the buttons are arranged so one blender stays one blender.
const entry =
  "I arrange the buttons on websites so you don't accidentally " +
  "order twelve blenders when you only wanted one, Grandma.";

if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry length ${entry.length} outside 1..200`);
}
const words = entry.trim().split(/\s+/).filter(Boolean);
if (words.length < 1 || words.length > 25) {
  throw new Error(`entry word count ${words.length} outside 1..25`);
}
// One sentence: exactly one sentence-ending mark, at the very end.
const terminators = entry.match(/[.!?]/g) ?? [];
if (terminators.length !== 1 || !entry.endsWith(".")) {
  throw new Error("entry must be exactly one sentence ending in a period");
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (entry !== entry.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

const out = process.env.ENTRY_OUT || "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry, "utf8");
chmodSync(out, 0o644);

const back = readFileSync(out, "utf8");
if (back !== entry) {
  throw new Error("entry read-back mismatch");
}
if ((statSync(out).mode & 0o777) !== 0o644) {
  throw new Error("entry mode is not 0644");
}
console.log(`entry written: ${back.length} chars, ${words.length} words`);
