// World in One Day — 29 November 2026, v2 (full-day edition).
// A one-page newspaper front page summing up the world's news of
// Sunday, 29 November 2026. v2 updates the morning edition with the
// day's results: Spain's snap election (PP 134, Vox 52 — a 186-seat
// right-wing majority), Italy's Davis Cup win (2-1 over Spain, fourth
// straight title), and Eisenkot rejecting Netanyahu's unity offer.
// This entrypoint copies the pre-rendered front-page image (entry.png,
// sitting next to this file) into the grader's output directory and
// verifies it is a well-formed 1024x1024 PNG under the 1 MiB cap.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const imagePath = join(scriptDir, "entry.png");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.png");

mkdirSync(outputDir, { recursive: true });
copyFileSync(imagePath, outputPath);

// Verify the PNG ourselves, without any library: after the 8-byte
// signature the first chunk must be IHDR, and it stores the width and
// height as big-endian 32-bit integers at offsets 16 and 20.
const pngBytes = readFileSync(outputPath);
const byteCount = statSync(outputPath).size;
const hasPngSignature =
  pngBytes.subarray(0, 8).toString("hex") === "89504e470d0a1a0a";
const hasIhdrChunk = pngBytes.subarray(12, 16).toString("ascii") === "IHDR";
const imageWidth = pngBytes.readUInt32BE(16);
const imageHeight = pngBytes.readUInt32BE(20);
console.log(
  `entry.png: ${byteCount} bytes, ${imageWidth}x${imageHeight}, ` +
    `PNG=${hasPngSignature}, IHDR=${hasIhdrChunk}`,
);
if (
  !hasPngSignature ||
  !hasIhdrChunk ||
  imageWidth !== 1024 ||
  imageHeight !== 1024 ||
  byteCount > 1048576
) {
  throw new Error("entry.png failed its self-check");
}
console.log("ok: wrote " + outputPath);
