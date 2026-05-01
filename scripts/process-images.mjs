import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const PUBLIC_DIR = 'c:/Users/harsh/OneDrive/Pictures/Antigravity/kronos/kronos-app/public/images';

async function compressImage(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const isPng = ext === '.png';
  const isHero = filePath.includes('hero');
  const targetSize = isHero ? 600 : 400;
  
  try {
    let pipeline = sharp(filePath).withMetadata();
    const meta = await pipeline.metadata();

    if (meta.width > 1800) {
      pipeline = pipeline.resize(1800, null, { withoutEnlargement: true });
    }

    let buffer;
    if (isPng) {
      buffer = await pipeline.png({ compressionLevel: 9 }).toBuffer();
    } else {
      buffer = await pipeline.webp({ quality: 90, effort: 6, smartSubsample: true }).toBuffer();
    }

    if (buffer.length / 1024 > targetSize) {
      pipeline = sharp(filePath).withMetadata().resize(1600, null, { withoutEnlargement: true });
      if (isPng) {
        buffer = await pipeline.png({ compressionLevel: 9 }).toBuffer();
      } else {
        buffer = await pipeline.webp({ quality: 88, effort: 6, smartSubsample: true }).toBuffer();
      }
    }

    fs.writeFileSync(filePath, buffer);
    console.log(`[OK] ${path.relative(PUBLIC_DIR, filePath)} (${(buffer.length / 1024).toFixed(1)}KB)`);
  } catch (err) {
    console.error(`[ERR] ${filePath}:`, err.message);
  }
}

async function walkDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      await walkDir(fullPath);
    } else if (/\.(png|jpg|jpeg|webp)$/i.test(file)) {
      await compressImage(fullPath);
    }
  }
}

console.log('--- STARTING OPTIMIZATION ---');
walkDir(PUBLIC_DIR).then(() => console.log('--- ALL DONE ---'));
