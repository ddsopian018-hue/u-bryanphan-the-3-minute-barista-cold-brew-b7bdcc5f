/* 92C hot-bloom + 0.5g salt-pinch, 1:8 fridge steep: bloom wakes extraction, salt and no-squeeze paper filtering keep bitterness out. */
const fs = require("fs");
const path = require("path");

const text =
  "100g coarse (sea-salt) coffee + 0.5g salt in jar. Bloom: 200g 92C water, stir 15s. Add 600g cold water (1:8), steep 16h in fridge. Paper-filter; no squeezing. Dilute 1:2 over ice.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), text, "utf8");
