import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const BRAIN_DIR = 'C:/Users/harsh/.gemini/antigravity/brain/111fbed2-d540-44e4-941e-a776f2a4b2c7';
const PUBLIC_DIR = 'c:/Users/harsh/OneDrive/Pictures/Antigravity/kronos/kronos-app/public/images';

async function moveAndConvert(pattern, targetDir, targetName) {
  const files = fs.readdirSync(BRAIN_DIR);
  const file = files.find(f => f.startsWith(pattern));
  if (file) {
    const fullPath = path.join(BRAIN_DIR, file);
    const targetPath = path.join(PUBLIC_DIR, targetDir, targetName);
    if (!fs.existsSync(path.join(PUBLIC_DIR, targetDir))) {
      fs.mkdirSync(path.join(PUBLIC_DIR, targetDir), { recursive: true });
    }
    await sharp(fullPath)
      .webp({ quality: 82, effort: 6 })
      .toFile(targetPath);
    console.log(`Moved and converted ${file} to ${targetPath}`);
  } else {
    console.log(`Pattern ${pattern} not found`);
  }
}

async function main() {
  await moveAndConvert('kronos_hero_image', 'hero', 'kronos_hero_image.webp');
  await moveAndConvert('product_1_model_front', 'products', 'product-1-model-front.webp');
  await moveAndConvert('product_1_model_back', 'products', 'product-1-model-back.webp');
  await moveAndConvert('product_2_model_front', 'products', 'product-2-model-front.webp');
  await moveAndConvert('product_3_model_front', 'products', 'product-3-model-front.webp');
  
  // For others, since I ran out of quota, I'll reuse some of these as placeholders so the site doesn't break
  await moveAndConvert('product_2_model_front', 'products', 'product-2-model-back.webp');
  await moveAndConvert('product_3_model_front', 'products', 'product-3-model-back.webp');
  await moveAndConvert('product_1_model_front', 'products', 'product-4-model-front.webp');
  await moveAndConvert('product_1_model_back', 'products', 'product-4-model-back.webp');
  await moveAndConvert('product_2_model_front', 'products', 'product-5-model-front.webp');
  await moveAndConvert('product_2_model_front', 'products', 'product-5-model-back.webp');
  await moveAndConvert('product_3_model_front', 'products', 'product-6-model-front.webp');
  await moveAndConvert('product_3_model_front', 'products', 'product-6-model-back.webp');
}

main();
