import sharp from "sharp";
import fs from "fs";
import path from "path";

const walk = (d) =>
  fs.readdirSync(d, { withFileTypes: true }).flatMap((f) =>
    f.isDirectory() ? walk(path.join(d, f.name)) : path.join(d, f.name)
  );

for (const file of walk("public")) {
  if (!/\.jpe?g$/i.test(file)) continue;
  const out = file.replace(/\.jpe?g$/i, ".webp");
  await sharp(file)
    .resize({ width: 1000, withoutEnlargement: true })
    .webp({ quality: 75 })
    .toFile(out);
  console.log("OK", out);
}