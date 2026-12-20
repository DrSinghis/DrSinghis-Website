import sharp from "sharp";
import fs from "fs";
import path from "path";

const folder = "src/assets/products";

const files = fs.readdirSync(folder);

for (const file of files) {
  if (!/\.(jpg|jpeg|png)$/i.test(file)) continue;

  const inputPath = path.join(folder, file);
  const outputPath = path.join(
    folder,
    `${path.parse(file).name}.webp`
  );

  await sharp(inputPath)
    .rotate()
    .resize({
      width: 900,
      height: 900,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: 82 })
    .toFile(outputPath);

  console.log(`Optimised: ${file}`);
}

console.log("Image optimisation completed!");