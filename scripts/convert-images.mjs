import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const directory = path.resolve(
  process.argv[2] || 'public/images/gallery'
);

const maxWidth = Number(process.argv[3] || 900);

let converted = 0;
let skipped = 0;
let failed = 0;

async function convertImages(folder) {

  const files = await fs.readdir(folder, {
    withFileTypes: true
  });

  for (const file of files) {

    const filePath = path.join(folder, file.name);

    // Process subfolders

    if (file.isDirectory()) {

      await convertImages(filePath);

      continue;

    }

    // Process JPG, JPEG and PNG files

    if (!/\.(jpg|jpeg|png)$/i.test(file.name)) {
      continue;
    }

    const outputPath = filePath.replace(
      /\.(jpg|jpeg|png)$/i,
      '.webp'
    );

    try {

      // Skip images that are already converted

      const existing = await fs.stat(outputPath)
        .catch(error => {

          if (error.code === 'ENOENT') {
            return null;
          }

          throw error;

        });

      if (existing) {

        console.log(`Skipped: ${file.name}`);

        skipped++;

        continue;

      }

      await sharp(filePath)
        .rotate()
        .resize({
          width: maxWidth,
          withoutEnlargement: true
        })
        .webp({
          quality: 80
        })
        .toFile(outputPath);

      converted++;

      console.log(
        `Converted: ${file.name} → ${path.basename(outputPath)}`
      );

    } catch (error) {

      failed++;

      console.error(
        `Failed: ${file.name}`,
        error.message
      );

    }

  }

}

await convertImages(directory);

console.log('\nConversion Completed');
console.log(`Converted: ${converted}`);
console.log(`Skipped: ${skipped}`);
console.log(`Failed: ${failed}`);

if (failed > 0) {
  process.exitCode = 1;
}