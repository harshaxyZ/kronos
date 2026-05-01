import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const productsDir = path.join(process.cwd(), 'public/images/products');

const images = [
  "do-i-look-like-him-front.webp",
  "do-i-look-like-him-back.webp",
  "f1-front.png",
  "f1-back.png",
  "they-come-they-go-front.webp",
  "they-come-they-go-back.webp",
  "zipper-front.webp",
  "zipper-back.webp",
  "shirt-front.webp",
  "shirt-back.webp",
  "pant-front.webp",
  "pant-back.webp"
];

async function processImages() {
  for (const img of images) {
    const inputPath = path.join(productsDir, img);
    const outputPath = path.join(productsDir, `upscaled-${img.replace('.png', '.webp')}`);
    
    if (fs.existsSync(inputPath)) {
      console.log(`Upscaling ${img}...`);
      
      // Determine if it's one of the grey ones to boost brightness
      const isGrey = img.includes('f1') || img.includes('they-come-they-go');
      
      let imgSharp = sharp(inputPath).resize({ width: 2400, withoutEnlargement: false });
      
      if (isGrey) {
        // Boost brightness and contrast to push light grey to white
        imgSharp = imgSharp.linear(1.3, 10);
      }
      
      await imgSharp
        .webp({ quality: 100 })
        .toFile(outputPath);
        
      // Safely leave as upscaled-* to avoid Windows file locks
      console.log(`Finished ${img}`);
    } else {
      console.log(`Skipping ${img}, not found.`);
    }
  }
}

processImages().catch(console.error);
