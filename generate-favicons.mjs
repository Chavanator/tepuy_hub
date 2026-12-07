import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const brandDir = path.join(process.cwd(), 'public', 'brand');

// Read the SVG favicon
const svgBuffer = fs.readFileSync(path.join(brandDir, 'favicon.svg'));

// Generate PNG favicons
const sizes = [16, 32, 48, 192, 512];

for (const size of sizes) {
  await sharp(svgBuffer)
    .resize(size, size)
    .png()
    .toFile(path.join(brandDir, `favicon-${size}.png`));
  console.log(`Generated favicon-${size}.png`);
}

// Generate apple-touch-icon (180x180)
await sharp(svgBuffer)
  .resize(180, 180)
  .png()
  .toFile(path.join(brandDir, 'apple-touch-icon.png'));
console.log('Generated apple-touch-icon.png');

// Generate safari-pinned-tab.svg (monochrome)
const safariSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none">
  <circle cx="16" cy="16" r="15" fill="#F2BF63"/>
  <text x="16" y="22" font-family="Georgia, serif" font-size="16" font-weight="600" fill="#171B18" text-anchor="middle">T</text>
</svg>`;
fs.writeFileSync(path.join(brandDir, 'safari-pinned-tab.svg'), safariSvg);
console.log('Generated safari-pinned-tab.svg');

console.log('All favicons generated!');
