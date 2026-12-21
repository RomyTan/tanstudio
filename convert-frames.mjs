import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const INPUT_DIR = "X:\\raw_frames";
const OUTPUT_DIR = path.resolve("public/frames");
const EXT_REGEX = /\.(png|jpe?g|webp|heic|heif|bmp|tiff?)$/i;

fs.mkdirSync(OUTPUT_DIR, { recursive: true });

// Hapus frame lama biar tidak ada sisa frame berlebih (misal bekas 360 frame)
for (const oldFile of fs.readdirSync(OUTPUT_DIR)) {
  if (/^frame_\d+\.webp$/i.test(oldFile)) {
    fs.unlinkSync(path.join(OUTPUT_DIR, oldFile));
  }
}

const files = fs
  .readdirSync(INPUT_DIR)
  .filter((f) => EXT_REGEX.test(f))
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }));

console.log(`Ditemukan ${files.length} gambar.`);

const BATCH_SIZE = 12;
for (let i = 0; i < files.length; i += BATCH_SIZE) {
  const batch = files.slice(i, i + BATCH_SIZE);
  await Promise.all(
    batch.map(async (file, offset) => {
      const idx = i + offset;
      const outName = `frame_${String(idx).padStart(3, "0")}.webp`;
      const inputPath = path.join(INPUT_DIR, file);
      const outputPath = path.join(OUTPUT_DIR, outName);

      await sharp(inputPath)
        .rotate()
        .webp({ quality: 82, effort: 4 })
        .toFile(outputPath);
    })
  );
  process.stdout.write(`\rConverted: ${Math.min(i + BATCH_SIZE, files.length)}/${files.length}`);
}

console.log("\nSelesai.");
