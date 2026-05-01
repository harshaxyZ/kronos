import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const heroDir = 'public/images/hero';
const sourceDir = '../../'; // Root dir from scripts/
const images = [
  { name: 'hero-1.webp', source: 'hero section model image 1.jpeg' },
  { name: 'hero-2.webp', source: 'hero section model image 2.jpeg' },
  { name: 'hero-3.webp', source: 'hero section model image 3.jpeg' }
];

async function optimize() {
  for (const img of images) {
    const inputPath = path.join(process.cwd(), img.source);
    const outputPath = path.join(heroDir, img.name);
    
    console.log(`Optimizing ${img.source} -> ${img.name}...`);
    await sharp(inputPath)
      .webp({ quality: 90 }) // Adjusted for 300-400KB target
      .toFile(outputPath);
    
    console.log(`Created ${outputPath}`);
  }
}

optimize().catch(console.error);
