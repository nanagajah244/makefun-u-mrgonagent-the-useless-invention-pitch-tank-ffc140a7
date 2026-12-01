// The Useless Invention Pitch Tank — u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7
// Writes one one-line pitch to /output/entry.txt.
//
// The pitch: a named made-up object (the ToastSaver), a plain everyday job
// (toasting bread) it manages to do worse than nothing, sold deadpan to a
// pitch-panel investor. The absurdity is specific and followed through:
// the toaster burns the bread, then prints a formal apology on the toast
// itself, in Comic Sans.
// REVISION (turn 5): the closing beat now gets an em-dash pause before
// "in Comic Sans", so the line lands on its strongest word instead of
// running the kicker into the sentence — a spoken pitch's beat, not a
// caption's comma.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Investors, meet the ToastSaver: a toaster that burns your bread, then prints a formal apology on the toast itself — in Comic Sans.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
