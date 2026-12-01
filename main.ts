const { mkdir, writeFile } = require("node:fs/promises");
const { join } = require("node:path");

const placard = "This 2026 kitchen sponge lifted food from plates with one porous face and scrubbed it with another; it was stored damp beside the sink until its smell became an unofficial replacement date.";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

async function writePlacard() {
  await mkdir(outputDirectory, { recursive: true });
  await writeFile(join(outputDirectory, "entry.txt"), `${placard}\n`, "utf8");
}

writePlacard();
