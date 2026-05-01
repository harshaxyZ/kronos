import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const PUBLIC_DIR = 'c:/Users/harsh/OneDrive/Pictures/Antigravity/kronos/kronos-app/public/images';

async function getFileSize(file) {
  const stats = fs.statSync(file);
  return (stats.size / 1024).toFixed(2) + 'KB';
}

async function compressImage(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const isPng = ext === '.png';
  const isHero = filePath.includes('hero');
  const targetSize = isHero ? 600 : 400;
  
  const beforeSize = await getFileSize(filePath);
  const tempPath = filePath + '.tmp';

  try {
    let pipeline = sharp(filePath).withMetadata();
    const meta = await pipeline.metadata();

    // Resize if above 1800px
    if (meta.width > 1800) {
      pipeline = pipeline.resize(1800, null, { withoutEnlargement: true });
    }

    if (isPng) {
      // Keep as PNG for transparency
      await pipeline.png({ compressionLevel: 9 }).toFile(tempPath);
    } else {
      // Convert to WebP
      await pipeline.webp({ quality: 90, effort: 6, smartSubsample: true }).toFile(tempPath);
    }

    let afterSize = parseFloat(await getFileSize(tempPath));

    // If still above target, resize to 1600 and retry at quality 88
    if (afterSize > targetSize) {
      pipeline = sharp(filePath).withMetadata().resize(1600, null, { withoutEnlargement: true });
      if (isPng) {
        await pipeline.png({ compressionLevel: 9 }).toFile(tempPath);
      } else {
        await pipeline.webp({ quality: 88, effort: 6, smartSubsample: true }).toFile(tempPath);
      }
      afterSize = parseFloat(await getFileSize(tempPath));
    }

    // Replace original
    fs.renameSync(tempPath, filePath);
    console.log(`Compressed ${path.basename(filePath)}: ${beforeSize} -> ${afterSize.toFixed(2)}KB`);
  } catch (err) {
    console.error(`Error compressing ${filePath}:`, err);
    if (fs.existsSync(tempPath)) fs.unlinkSync(tempPath);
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

console.log('Starting compression pipeline...');
walkDir(PUBLIC_DIR).then(() => console.log('Compression complete.'));
