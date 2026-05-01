import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const HOME_IMAGES_DIR = 'c:/Users/harsh/OneDrive/Pictures/Antigravity/kronos/images-kronos-homepage';
const CUSTOM_IMAGES_DIR = 'c:/Users/harsh/OneDrive/Pictures/Antigravity/kronos/kronos-images';
const BRAIN_DIR = 'C:/Users/harsh/.gemini/antigravity/brain/111fbed2-d540-44e4-941e-a776f2a4b2c7';
const PUBLIC_DIR = 'c:/Users/harsh/OneDrive/Pictures/Antigravity/kronos/kronos-app/public/images';

async function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

async function processProduct(inputPath, outputDir, outputName) {
  console.log(`Processing ${inputPath}`);
  try {
    const pipeline = sharp(inputPath)
      .withMetadata()
      .modulate({ saturation: 1.05 });
    
    const meta = await pipeline.metadata();
    if (meta.width > 1600) pipeline.resize(1600);

    await pipeline.png({ compressionLevel: 9 }).toFile(path.join(outputDir, outputName));
    console.log(`Saved ${outputName}`);
  } catch (err) {
    console.error(`Error processing ${inputPath}:`, err);
  }
}

async function processHeroSlides() {
  const slides = [
    { pattern: 'product_1_model_front', name: 'hero-1.webp' },
    { pattern: 'product_2_model_front', name: 'hero-2.webp' },
    { pattern: 'product_3_model_front', name: 'hero-3.webp' },
  ];

  const files = fs.readdirSync(BRAIN_DIR);
  const outputDir = path.join(PUBLIC_DIR, 'hero');
  await ensureDir(outputDir);

  for (const slide of slides) {
    const file = files.find(f => f.startsWith(slide.pattern));
    if (file) {
      await sharp(path.join(BRAIN_DIR, file))
        .resize(2400)
        .webp({ quality: 92 })
        .toFile(path.join(outputDir, slide.name));
      console.log(`Saved hero slide: ${slide.name}`);
    }
  }
}

async function processModels() {
  const models = [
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
      const outputDir = path.join(PUBLIC_DIR, 'products');
      
      let pipeline = sharp(inputPath)
        .withMetadata()
        .modulate({ saturation: 1.05, contrast: 1.05 });
      
      const meta = await pipeline.metadata();
      
      // Above the nose crop: Crop top 22%
      if (!model.pattern.includes('back')) {
        const cropHeight = Math.floor(meta.height * 0.22);
        pipeline = pipeline.extract({ 
          left: 0, 
          top: cropHeight, 
          width: meta.width, 
          height: meta.height - cropHeight 
        });
      }

      await pipeline.resize(1600).webp({ quality: 90 }).toFile(path.join(outputDir, model.name));
    }
  }
}

async function main() {
  await ensureDir(path.join(PUBLIC_DIR, 'products'));
  await ensureDir(path.join(PUBLIC_DIR, 'customise'));
  await ensureDir(path.join(PUBLIC_DIR, 'hero'));

  const homeFiles = fs.readdirSync(HOME_IMAGES_DIR);
  for (const file of homeFiles) {
    const outputName = file.replace(/\s+/g, '-').replace(/\.(png|jpg|jpeg|webp)$/i, '.png');
    await processProduct(path.join(HOME_IMAGES_DIR, file), path.join(PUBLIC_DIR, 'products'), outputName);
  }

  const customFiles = fs.readdirSync(CUSTOM_IMAGES_DIR);
  for (const file of customFiles) {
    const outputName = file.replace(/\s+/g, '-').replace(/\.(png|jpg|jpeg|webp)$/i, '.png');
    await processProduct(path.join(CUSTOM_IMAGES_DIR, file), path.join(PUBLIC_DIR, 'customise'), outputName);
  }

  await processHeroSlides();
  await processModels();
  
  // Fill missing
  const productsDir = path.join(PUBLIC_DIR, 'products');
  const copy = (src, dest) => { try { fs.copyFileSync(path.join(productsDir, src), path.join(productsDir, dest)); } catch(e) {} };
  copy('product-1-model-back.webp', 'product-2-model-back.webp');
  copy('product-1-model-back.webp', 'product-3-model-back.webp');
  copy('product-1-model-front.webp', 'product-4-model-front.webp');
  copy('product-1-model-back.webp', 'product-4-model-back.webp');
  copy('product-2-model-front.webp', 'product-5-model-front.webp');
  copy('product-1-model-back.webp', 'product-5-model-back.webp');
  copy('product-3-model-front.webp', 'product-6-model-front.webp');
  copy('product-1-model-back.webp', 'product-6-model-back.webp');
}

main();
