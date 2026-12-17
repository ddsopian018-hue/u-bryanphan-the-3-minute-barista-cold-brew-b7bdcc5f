/* 1:8 no-squeeze paper-strain cold brew concentrate. */
const fs = require("fs");
const path = require("path");

const text =
  "100g coarse sea-salt-ground coffee + 800g cold water in jar; stir 10s. Cover, steep 14h room temp. Strain via paper, never squeeze grounds. Dilute 1:2 concentrate:water over ice.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), text, "utf8");
