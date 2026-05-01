import fs from 'fs';
import path from 'path';

const PUBLIC_DIR = 'c:/Users/harsh/OneDrive/Pictures/Antigravity/kronos/kronos-app/public/images/products';

const files = fs.readdirSync(PUBLIC_DIR);
for (const file of files) {
  if (file.endsWith('.png')) {
    const webp = file.replace('.png', '.webp');
    if (files.includes(webp)) {
      console.log(`Deleting redundant PNG: ${file}`);
      fs.unlinkSync(path.join(PUBLIC_DIR, file));
    }
  }
}
