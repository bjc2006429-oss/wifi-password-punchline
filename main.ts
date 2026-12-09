// Entry for "Wi-Fi Password Punchline Sprint" (make.fun).
// One-line joke about Wi-Fi passwords: the guest password is "guest123",
// guessed 4,127 times this year — mostly by the owner, in his own house.
// The laugh is the reversal: the person who set the password cannot
// remember it, and the count makes the failure concrete. Deadpan delivery,
// no explanation of the joke. The em dash keeps it one breath: setup,
// number, punchline.
// Gate: one single line, 1-140 characters. This entry is 104 characters,
// verified by the check in main() below.
//
// Deterministic, Node 22 standard library only, no network. It writes the
// single line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// and prints it. Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The guest network password is 'guest123', guessed 4,127 times this year — mostly by me, in my own house.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 140 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-140 gate`);
  }
  if (ENTRY.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY} (${chars} chars)`);
}

main();
