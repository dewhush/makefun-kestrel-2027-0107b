import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  'By Dec 31 2027, wallets that Arkham Intelligence labels "AI agent" will jointly hold 100,000+ BTC and BTC/USD will close above $250,000 on Coinbase.';

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE + "\n");
console.log(LINE.length);
