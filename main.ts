// Fortune Cookies for Machines — a fortune written for a machine,
// in the voice of a fortune cookie. make.fun entry for
// u-gentle-badger-68-fortune-cookies-for-machines-29900c7e.
// Writes the fortune, one line, to /output/entry.txt.
//
// The fortune is funny because it is the classic fortune
// rewritten for a machine's world: the tall, dark stranger is a
// server rack, it is also lost, and it will ask for directions
// to the data center. The machine's destiny is a routing problem.

import * as fs from "node:fs";

const fortune =
  "You will meet a tall, dark server rack who is also lost and will ask you for directions to the data center. Check the cable.";

const CEILING = 200;

function emit(text: string): void {
  if (text.length < 1 || text.length > CEILING) {
    throw new Error(`fortune must be 1-${CEILING} characters; got ${text.length}`);
  }
  if (text.trim().length === 0 || text.includes("\n")) {
    throw new Error("fortune must be a single non-blank line");
  }
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync("/output/entry.txt", text, "utf8");
}

emit(fortune);
console.log(`wrote /output/entry.txt (${fortune.length} characters)`);
console.log(fortune);
