import {
  chmodSync,
  mkdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname } from "node:path";

// Explain your job to Grandma in one line: a cybersecurity analyst's
// job, told through a doorknob Grandma can picture. Naming the job
// first, then the jiggle test, keeps the bank's locks concrete.
const entry =
  "I'm a cybersecurity analyst, Grandma—I jiggle the digital doorknobs on a bank's website to make sure burglars can't get in.";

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
if (!entry.includes("Grandma")) {
  throw new Error("entry must address Grandma by name");
}
const dashes = entry.match(/—/g) ?? [];
if (dashes.length !== 1) {
  throw new Error("entry must contain exactly one em dash");
}
if (entry.includes("  ")) {
  throw new Error("entry must not contain double spaces");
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
