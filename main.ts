import fs from "fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const name = fs.readdirSync(inputDir).find((file) => file.endsWith(".in"));
const text = fs.readFileSync(inputDir + "/" + name, "utf8");

function swapPairs(line) {
  const chars = [...line];
  for (let i = 0; i + 1 < chars.length; i += 2) {
    [chars[i], chars[i + 1]] = [chars[i + 1], chars[i]];
  }
  return chars.join("");
}

const outputName = name.replace(/\.in$/, ".out");
fs.writeFileSync(outputDir + "/" + outputName, text.split("\n").map(swapPairs).join("\n"));
