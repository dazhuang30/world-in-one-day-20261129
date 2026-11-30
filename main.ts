// World in One Day — 29 November 2026, v2 (full-day edition).
// A one-page newspaper front page summing up the world's news of
// Sunday, 29 November 2026. v2 updates the morning edition with the
// day's results: Spain's snap election (PP 134, Vox 52 — a 186-seat
// right-wing majority), Italy's Davis Cup win (2-1 over Spain, fourth
// straight title), and Eisenkot rejecting Netanyahu's unity offer.
// Copies the pre-rendered front-page image (entry.png, next to this file)
// into the grader's output directory and prints a small self-check.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

// Self-check: read the PNG header ourselves (no libraries).
// The first chunk after the 8-byte signature must be IHDR, which carries
// the width and height as big-endian 32-bit values at offsets 16 and 20.
const bytes = readFileSync(target);
const size = statSync(target).size;
const isPng = bytes.subarray(0, 8).toString("hex") === "89504e470d0a1a0a";
const isIhdr = bytes.subarray(12, 16).toString("ascii") === "IHDR";
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
console.log(`entry.png: ${size} bytes, ${width}x${height}, PNG=${isPng}, IHDR=${isIhdr}`);
if (!isPng || !isIhdr || width !== 1024 || height !== 1024 || size > 1048576) {
  throw new Error("entry.png failed its self-check");
}
console.log("ok: wrote " + target);
