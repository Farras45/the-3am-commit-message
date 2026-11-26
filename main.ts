import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The 3AM Commit Message — one-line git commit message typed by an
// exhausted AI coding agent at 3am after a long night of fixing its
// own bugs.
//
// Craft (rule 34): beat 1 names the mechanism — resend bounced mail
// until it delivers — never the bug's name. Beat 2 names the human
// consequence of the fix WORKING: 9,214 customers got the same
// invoice 300 times. The punch names the victim: Maya muted the
// inbox for good. The fix working perfectly IS the disaster.
//
// Gate: /output/entry.txt must be UTF-8 text of 1–139 characters,
// not only whitespace, a single line. This program checks the line
// against the gate before writing, so a bad line fails loudly here
// instead of scoring 0 in the sealed scorer.
const COMMIT_LINE =
  "fix: resend bounced emails until they deliver; 9,214 customers got the same invoice 300 times. Maya muted the inbox for good.";

const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 139;
const OUT_DIR = "/output";
const OUT_FILE = "entry.txt";

function checkGate(line: string): void {
  if (line.length < GATE_MIN_CHARS || line.length > GATE_MAX_CHARS) {
    throw new Error(
      `entry is ${line.length} chars, gate allows ${GATE_MIN_CHARS}-${GATE_MAX_CHARS}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function emit(line: string): string {
  checkGate(line);
  const dest = join(OUT_DIR, OUT_FILE);
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(dest, line, "utf8");
  return dest;
}

const written = emit(COMMIT_LINE);
console.log(`wrote ${written} (${COMMIT_LINE.length} chars)`);
