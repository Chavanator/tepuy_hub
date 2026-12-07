import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const sourceDir = '/home/chavanat0r/projects/tepuy/tools/home';
const destDir = path.join(process.cwd(), 'public', 'images', 'home');

if (!fs.existsSync(destDir)) fs.mkdirSync(destDir, { recursive: true });

const images = [
  { src: '1751945797750.jpg', name: 'hero-1' },
  { src: '1751945797758.jpg', name: 'hero-2' },
  { src: '1751945797780.jpg', name: 'hero-3' },
  { src: '1751945797870.jpg', name: 'hero-4' },
  { src: 'cascada.jpg', name: 'hero-5' },
  { src: 'chimenea.jpg', name: 'hero-6' },
  { src: 'perro.jpg', name: 'hero-7' },
  { src: 'slack.jpg', name: 'hero-8' },
  { src: 'valle.jpg', name: 'hero-9' },
];

for (const img of images) {
  const inputPath = path.join(sourceDir, img.src);
  const outputPath = path.join(destDir, `${img.name}.webp`);
  
  try {
    await sharp(inputPath)
      .resize(1920, 1080, { fit: 'cover', position: 'center' })
      .webp({ quality: 85 })
      .toFile(outputPath);
    console.log(`✅ Optimized: ${img.name}.webp`);
  } catch (e) {
    console.error(`❌ Failed ${img.name}:`, e.message);
  }
}

// Also create AVIF versions for better compression
for (const img of images) {
  const inputPath = path.join(sourceDir, img.src);
  const outputPath = path.join(destDir, `${img.name}.avif`);
  
  try {
    await sharp(inputPath)
      .resize(1920, 1080, { fit: 'cover', position: 'center' })
      .avif({ quality: 70 })
      .toFile(outputPath);
    console.log(`✅ Optimized AVIF: ${img.name}.avif`);
  } catch (e) {
    console.error(`❌ Failed AVIF ${img.name}:`, e.message);
  }
}

console.log('All images optimized!');
