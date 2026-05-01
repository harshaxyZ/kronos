import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const productsDir = path.join(process.cwd(), 'public/images/products');

const imagesToProcess = [
  "f1-front.webp",
  "f1-back.webp",
  "they-come-they-go-front.webp",
  "they-come-they-go-back.webp"
];

async function removeBg() {
  for (const imgName of imagesToProcess) {
    const inputPath = path.join(productsDir, imgName);
    const outputPath = path.join(productsDir, `nobg-${imgName}`);
    
    if (!fs.existsSync(inputPath)) {
      console.log(`Skipping ${imgName}, not found.`);
      continue;
    }
    
    console.log(`Processing ${imgName}...`);
    
    try {
      // 1. Get raw pixel data
      const { data, info } = await sharp(inputPath)
        .ensureAlpha() // Make sure it has 4 channels (RGBA)
        .raw()
        .toBuffer({ resolveWithObject: true });
      
      const { width, height, channels } = info;
      
      // 2. We'll sample the top-left pixel to get the background color
      // It's likely a grey color.
      const bgR = data[0];
      const bgG = data[1];
      const bgB = data[2];
      
      // We will make pixels transparent if they are "close enough" to the bg color
      // Or simply, if they are light grey/white (r,g,b > 180 and relatively neutral)
      
      for (let i = 0; i < data.length; i += channels) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        
        // Tolerance checks
        const isLight = r > 180 && g > 180 && b > 180;
        const isNeutral = Math.abs(r - g) < 30 && Math.abs(r - b) < 30 && Math.abs(g - b) < 30;
        
        if (isLight && isNeutral) {
          data[i + 3] = 0; // Set Alpha to 0
        }
      }
      
      // 3. Save the modified image
      await sharp(data, {
        raw: { width, height, channels }
      })
      .webp({ quality: 100 })
      .toFile(outputPath);
      
      // Avoid Windows locks by keeping the 'nobg-' prefix
      console.log(`Created ${outputPath}`);
      
    } catch (e) {
      console.error(`Error processing ${imgName}:`, e);
    }
  }
}

removeBg().catch(console.error);
