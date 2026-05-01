import sharp from 'sharp';
import path from 'path';

async function fixTransparency(input, output) {
  try {
    const { data, info } = await sharp(input)
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i+1];
      const b = data[i+2];
      
      // Target white and light grey (checkerboard)
      if (r > 230 && g > 230 && b > 230) {
        data[i+3] = 0;
      }
    }

    await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
      .png()
      .toFile(output);
    console.log(`Fixed: ${output}`);
  } catch (err) {
    console.error(err);
  }
}

fixTransparency(
  'c:/Users/harsh/OneDrive/Pictures/Antigravity/kronos/images-kronos-homepage/f1-front.png',
  'c:/Users/harsh/OneDrive/Pictures/Antigravity/kronos/kronos-app/public/images/products/f1-front.png'
);

fixTransparency(
  'c:/Users/harsh/OneDrive/Pictures/Antigravity/kronos/images-kronos-homepage/f1-back.png',
  'c:/Users/harsh/OneDrive/Pictures/Antigravity/kronos/kronos-app/public/images/products/f1-back.png'
);
