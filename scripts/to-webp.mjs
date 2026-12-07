import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const dir = path.resolve("public/frames");
const files = fs
  .readdirSync(dir)
  .filter((f) => /\.jpe?g$/i.test(f))
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

for (let i = 0; i < files.length; i++) {
  const inputPath = path.join(dir, files[i]);
  const outName = `frame_${String(i).padStart(3, "0")}.webp`;
  const outputPath = path.join(dir, outName);

  await sharp(inputPath).webp({ quality: 78, effort: 4 }).toFile(outputPath);
  fs.unlinkSync(inputPath);
}

console.log(`Selesai: ${files.length} file WebP siap di public/frames.`);