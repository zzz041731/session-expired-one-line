// Your Session Has Expired: The One-Line Version That Hurts — make.fun entry (program/v1).
//
// Writes exactly one line — the expired-session notice, rewritten funny
// and painful — to /output/entry.txt. No trailing newline: the file holds
// the line and nothing else. The line must stay one line of 1–199
// characters, with the punchline landing on its final words.
// Node 22, standard library only, no network, no input files.
import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "Your session has expired. That brilliant paragraph you just wrote now lives only in your head, and your head is next — please log in again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} characters to ${path.join(outDir, "entry.txt")}`);
