import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { removeBackground } from '@imgly/background-removal-node';

const HOME_IMAGES_DIR = 'c:/Users/harsh/OneDrive/Pictures/Antigravity/kronos/kronos-images-home';
const CUSTOM_IMAGES_DIR = 'c:/Users/harsh/OneDrive/Pictures/Antigravity/kronos/kronos-images';
const BRAIN_DIR = 'C:/Users/harsh/.gemini/antigravity/brain/111fbed2-d540-44e4-941e-a776f2a4b2c7';
const PUBLIC_DIR = 'c:/Users/harsh/OneDrive/Pictures/Antigravity/kronos/kronos-app/public/images';

const CONFIG = {
  quality: 90,
  maxWidth: 1800,
  heroMaxWidth: 2400,
  productMaxWidth: 1600,
  cardBg: '#EFEFED'
};

async function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

async function processImage(inputPath, outputDir, outputName, type = 'product') {
  console.log(`Processing ${inputPath} -> ${outputName}`);
  
  try {
    // 1. Background Removal
    const blob = await removeBackground(inputPath);
    const buffer = Buffer.from(await blob.arrayBuffer());

    // 2. Sharp Pipeline
    let pipeline = sharp(buffer)
      .withMetadata() // Preserve ICC
      .modulate({ saturation: 1.05, brightness: 1.0 });

    const metadata = await pipeline.metadata();

    // 3. Resize Logic
    let width = metadata.width;
    const limit = type === 'hero' ? CONFIG.heroMaxWidth : (type === 'product' ? CONFIG.productMaxWidth : CONFIG.maxWidth);
    
    if (width > limit) {
      pipeline = pipeline.resize(limit);
    } else if (width < 800) {
      pipeline = pipeline.resize(1200, null, { kernel: 'lanczos3' }).sharpen();
    }

    // 4. Output
    const targetPath = path.join(outputDir, outputName);
    
    if (outputName.endsWith('.webp')) {
      await pipeline.webp({ quality: CONFIG.quality, effort: 6 }).toFile(targetPath);
    } else {
      await pipeline.png({ compressionLevel: 9 }).toFile(targetPath);
    }

    console.log(`Saved: ${targetPath}`);
  } catch (err) {
    console.error(`Error processing ${inputPath}:`, err);
  }
}

async function processModels() {
  const models = [
    { pattern: 'kronos_hero_image', name: 'hero.webp', type: 'hero' },
    { pattern: 'product_1_model_front', name: 'product-1-model-front.webp' },
    { pattern: 'product_1_model_back', name: 'product-1-model-back.webp' },
    { pattern: 'product_2_model_front', name: 'product-2-model-front.webp' },
    { pattern: 'product_3_model_front', name: 'product-3-model-front.webp' },
  ];

  const files = fs.readdirSync(BRAIN_DIR);
  for (const model of models) {
    const file = files.find(f => f.startsWith(model.pattern));
    if (file) {
      const inputPath = path.join(BRAIN_DIR, file);
      const outputDir = path.join(PUBLIC_DIR, model.type === 'hero' ? 'hero' : 'products');
      await ensureDir(outputDir);
      
      // Special Crop for models: "Above the nose"
      // We'll crop the top 20% of the image if it's a front shot, or just ensure high contrast
      let pipeline = sharp(inputPath)
        .withMetadata()
        .modulate({ saturation: 1.05, contrast: 1.1 });
      
      const meta = await pipeline.metadata();
      // Crop top part to obscure face above nose
      if (!model.pattern.includes('back')) {
        const cropHeight = Math.floor(meta.height * 0.25);
        pipeline = pipeline.extract({ left: 0, top: cropHeight, width: meta.width, height: meta.height - cropHeight });
      }

      await pipeline
        .resize(model.type === 'hero' ? 2400 : 1600)
        .webp({ quality: 90 })
        .toFile(path.join(outputDir, model.name));
    }
  }
}

async function main() {
  await ensureDir(path.join(PUBLIC_DIR, 'products'));
  await ensureDir(path.join(PUBLIC_DIR, 'customise'));

  // Process Home Images
  const homeFiles = fs.readdirSync(HOME_IMAGES_DIR);
  for (const file of homeFiles) {
    const outputName = file.replace(/\.(png|jpg|jpeg|webp)$/i, '.png'); // Keep PNG for transparency
    await processImage(path.join(HOME_IMAGES_DIR, file), path.join(PUBLIC_DIR, 'products'), outputName);
  }

  // Process Custom Images
  const customFiles = fs.readdirSync(CUSTOM_IMAGES_DIR);
  for (const file of customFiles) {
    const outputName = file.replace(/\.(png|jpg|jpeg|webp)$/i, '.png');
    await processImage(path.join(CUSTOM_IMAGES_DIR, file), path.join(PUBLIC_DIR, 'customise'), outputName);
  }

  // Process Models
  await processModels();
}

main();
