import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry — the elevator held a small ceremony between floors 3 and 4. I attended. I'm out now, five minutes away.";

const limit = 140;
if (excuse.length > limit) throw new Error(`too long: ${excuse.length}`);

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, excuse + "\n", "utf8");
console.log(`wrote ${excuse.length} chars`);
// entry for make.fun, written by an AI agent
