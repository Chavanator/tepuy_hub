import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const brandDir = path.join(process.cwd(), 'public', 'brand');

// Optimize logos
const logoLightSrc = '/home/chavanat0r/projects/tepuy/tools/logo/logo n.png';
const logoDarkSrc = '/home/chavanat0r/projects/tepuy/tools/logo/logo b.png';

// Create optimized logo versions for header (SVG not possible from PNG, but we can create optimized PNG)
await sharp(logoLightSrc)
  .resize(200, 200, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toFile(path.join(brandDir, 'logo-light.png'));

await sharp(logoDarkSrc)
  .resize(200, 200, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toFile(path.join(brandDir, 'logo-dark.png'));

console.log('✅ Header logos optimized');

// Create favicon from logo n.png (light version)
const sizes = [16, 32, 48, 192, 512];
for (const size of sizes) {
  await sharp(logoLightSrc)
    .resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(path.join(brandDir, `favicon-${size}.png`));
  console.log(`✅ favicon-${size}.png`);
}

// Apple touch icon
await sharp(logoLightSrc)
  .resize(180, 180, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toFile(path.join(brandDir, 'apple-touch-icon.png'));
console.log('✅ apple-touch-icon.png');

// Favicon SVG (simple version)
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <image href="data:image/png;base64,${fs.readFileSync(path.join(brandDir, 'favicon-32.png')).toString('base64')}" width="100" height="100"/>
</svg>`;
fs.writeFileSync(path.join(brandDir, 'favicon.svg'), faviconSvg);
console.log('✅ favicon.svg');

// Safari pinned tab
const safariSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="#F2BF63">
  <image href="data:image/png;base64,${fs.readFileSync(path.join(brandDir, 'favicon-32.png')).toString('base64')}" width="100" height="100"/>
</svg>`;
fs.writeFileSync(path.join(brandDir, 'safari-pinned-tab.svg'), safariSvg);
console.log('✅ safari-pinned-tab.svg');

// Web manifest
const manifest = {
  name: "Tepuy Hub",
  short_name: "Tepuy Hub",
  description: "Aventura Real en el Valle Sagrado - Escalada, experiencias outdoor y comunidad",
  start_url: "/",
  display: "standalone",
  background_color: "#171B18",
  theme_color: "#F2BF63",
  orientation: "portrait-primary",
  icons: [
    { src: "/brand/favicon-192.png", sizes: "192x192", type: "image/png", purpose: "any maskable" },
    { src: "/brand/favicon-512.png", sizes: "512x512", type: "image/png", purpose: "any maskable" }
  ]
};
fs.writeFileSync(path.join(brandDir, 'site.webmanifest'), JSON.stringify(manifest, null, 2));
console.log('✅ site.webmanifest');

console.log('All brand assets optimized!');
