import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One sentence, plain words, kitchen-table image: a chatbot is a fast
// parrot, and its famous habit of making things up becomes inventing
// uncles, which any grandma can picture and laugh at.
const entry =
  "Grandma, I train AI chatbots, teaching a very fast parrot to answer politely and stop confidently inventing uncles when it forgets.";

function check(text: string): void {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0 || words.length > 25) {
    throw new Error(`word count ${words.length} is outside 1..25`);
  }
  if (text.length < 1 || text.length > 200) {
    throw new Error(`character count ${text.length} is outside 1..200`);
  }
  if (!text.endsWith(".") || (text.match(/[.!?]/g) ?? []).length !== 1) {
    throw new Error("entry must be exactly one sentence");
  }
  if (/[\r\n]/.test(text) || text.includes("\u2014") || /https?:\/\//.test(text)) {
    throw new Error("entry must be one plain line with no links");
  }
}

check(entry);

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", "utf8");
