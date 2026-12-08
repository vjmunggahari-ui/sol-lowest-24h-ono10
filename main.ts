import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "$57.14 — buy the flush: SOL lost $60, cracked $58.68 today, and a 17% weekly slide has one more leg.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
