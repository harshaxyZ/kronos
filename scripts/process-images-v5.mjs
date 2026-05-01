import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const PROJECT_ROOT = 'c:/Users/harsh/OneDrive/Pictures/Antigravity/kronos';
const HOME_IMAGES_DIR = path.join(PROJECT_ROOT, 'images-kronos-homepage');
const CUSTOM_IMAGES_DIR = path.join(PROJECT_ROOT, 'kronos-images');
const PUBLIC_DIR = path.join(PROJECT_ROOT, 'kronos-app/public/images');
const LOGO_FILE = path.join(CUSTOM_IMAGES_DIR, 'kronos-logo.png');

async function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

async function getFileSize(file) {
  const stats = fs.statSync(file);
  return (stats.size / 1024).toFixed(2) + 'KB';
}

async function processImage(inputPath, outputDir, outputName, options = {}) {
  const { isTransparent = false, maxWidth = 1800, forceTarget = false } = options;
  const tempOutput = path.join(outputDir, 'temp_' + outputName);
  const finalOutput = path.join(outputDir, outputName);
  
  await ensureDir(outputDir);

  try {
    let pipeline = sharp(inputPath).withMetadata();
    const meta = await pipeline.metadata();

    // Resize if above 1800px
    if (meta.width > maxWidth) {
      pipeline = pipeline.resize(maxWidth, null, { withoutEnlargement: true });
    }

    // Background removal for F1 specifically if requested or detected
    if (inputPath.toLowerCase().includes('f1') && inputPath.toLowerCase().endsWith('.png')) {
      const { data, info } = await pipeline.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
      for (let i = 0; i < data.length; i += 4) {
        // Simple color mask for checkerboard white/grey
        const r = data[i], g = data[i+1], b = data[i+2];
        if (r > 230 && g > 230 && b > 230) data[i+3] = 0;
      }
      pipeline = sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } });
    }

    const beforeSize = await getFileSize(inputPath);

    if (isTransparent || outputName.endsWith('.png')) {
      await pipeline.png({ compressionLevel: 9 }).toFile(finalOutput);
    } else {
      await pipeline.webp({ quality: 90, effort: 6, smartSubsample: true }).toFile(finalOutput);
      
      const afterSize = await getFileSize(finalOutput);
      // Retry if above target
      if (parseFloat(afterSize) > (outputName.includes('hero') ? 600 : 400)) {
        await sharp(inputPath)
          .resize(1600, null, { withoutEnlargement: true })
          .webp({ quality: 88, effort: 6, smartSubsample: true })
          .toFile(finalOutput);
      }
    }

    const afterSizeFinal = await getFileSize(finalOutput);
    console.log(`Processed ${outputName}: ${beforeSize} -> ${afterSizeFinal}`);
  } catch (err) {
    console.error(`Error processing ${inputPath}:`, err);
  }
}

async function main() {
  // Hero Section
  const heroImages = [
    { name: 'hero section model image 1.jpeg', output: 'hero-1.webp' },
    { name: 'hero section model image 2.jpeg', output: 'hero-2.webp' },
    { name: 'hero section model image 3.jpeg', output: 'hero-3.webp' },
  ];

  for (const hero of heroImages) {
    await processImage(path.join(PROJECT_ROOT, hero.name), path.join(PUBLIC_DIR, 'hero'), hero.output);
  }

  // Home Page Products
  const homeFiles = fs.readdirSync(HOME_IMAGES_DIR);
  for (const file of homeFiles) {
    const isF1 = file.toLowerCase().includes('f1');
    const outputName = file.replace(/\s+/g, '-').replace(/\.(png|jpg|jpeg|webp)$/i, isF1 ? '.png' : '.webp');
    await processImage(path.join(HOME_IMAGES_DIR, file), path.join(PUBLIC_DIR, 'products'), outputName, {
      isTransparent: isF1 // F1 needs PNG for transparency
    });
  }

  // Customise Assets
  const customFiles = fs.readdirSync(CUSTOM_IMAGES_DIR);
  for (const file of customFiles) {
    if (file.toLowerCase().includes('logo')) continue;
    const isPng = file.toLowerCase().endsWith('.png');
    const outputName = file.replace(/\s+/g, '-').replace(/\.(png|jpg|jpeg|webp)$/i, isPng ? '.png' : '.webp');
    await processImage(path.join(CUSTOM_IMAGES_DIR, file), path.join(PUBLIC_DIR, 'customise'), outputName, {
      isTransparent: isPng
    });
  }

  // Logo
  await processImage(LOGO_FILE, PUBLIC_DIR, 'logo.png', { isTransparent: true, maxWidth: 400 });

  console.log('Image processing complete.');
}

main();
