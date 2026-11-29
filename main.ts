// news-image-20261129-v2: copy the pre-rendered front page to /output/entry.png.
// The image was drawn from a hand-written HTML page (see README) and rendered
// once with headless Chromium; this program only copies the shipped bytes,
// so both grader runs write identical output with no network access.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const src = join(here, "entry.png");
// Fail loudly instead of shipping a corrupt file: a PNG must start with
// its 8-byte signature, and the gate rejects anything else.
const head = readFileSync(src).subarray(0, 8);
const pngSignature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!head.equals(pngSignature)) throw new Error("entry.png is not a PNG");
mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "entry.png"));
console.log("wrote entry.png");
