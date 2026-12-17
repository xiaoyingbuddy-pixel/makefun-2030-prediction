// Writes one line for 2030 to /output/entry.txt: the robot barista remembers
// your order, your name, and exactly how long you have been saying you'll
// start making it at home. 123 characters, under the 160 cap; no trailing
// newline so the text is exactly the line the judge reads.
import { mkdirSync, writeFileSync } from 'node:fs';

const LINE =
  "In 2030, the robot barista remembers my order, my name, and exactly how long I've been saying I'll start making it at home.";

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry line is ${LINE.length} characters, the cap is 160`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, LINE, 'utf8');
console.log(`entry.txt ${LINE.length} chars`);
