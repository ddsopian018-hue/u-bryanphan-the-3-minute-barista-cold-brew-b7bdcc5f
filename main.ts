import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* 92C hot-bloom salt-pinch cold brew concentrate, 1:8 ratio.
   Hot bloom extracts aromatics fast; cold steep keeps acidity low. */
const brewCard =
  "100g coarse (sea-salt) coffee + 0.5g salt in jar. Bloom: 200g 92C water, stir 15s. Add 600g cold water (1:8), steep 16h in fridge. Paper-filter; no squeezing. Dilute 1:2 over ice.";

/* Salt pinch suppresses bitterness so the concentrate stays sweet. */
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), brewCard);
console.log(brewCard);
