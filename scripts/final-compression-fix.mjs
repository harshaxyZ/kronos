import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const DIR = 'c:/Users/harsh/OneDrive/Pictures/Antigravity/kronos/kronos-app/public/images/products';

async function fix() {
  const files = fs.readdirSync(DIR);
  for (const file of files) {
    if (file.endsWith('.webp')) {
      const fullPath = path.join(DIR, file);
      const stats = fs.statSync(fullPath);
      if (stats.size > 400 * 1024) {
        console.log(`Resizing ${file}...`);
        const buf = await sharp(fullPath)
          .resize(1200, null, { withoutEnlargement: true })
          .webp({ quality: 85 })
          .toBuffer();
        fs.writeFileSync(fullPath, buf);
      }
    }
  }
}

fix();
