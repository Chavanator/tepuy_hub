import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const mediaRoot = '/home/chavanat0r/projects/tepuy-hub/media';
const publicRoot = '/home/chavanat0r/projects/tepuy-hub/public';

async function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

async function optimizeImage(inputPath, outputPath, options = {}) {
  const {
    width = 1920,
    height = 1080,
    fit = 'cover',
    quality = 85,
    avifQuality = 70,
  } = options;

  try {
    // WebP version
    await sharp(inputPath)
      .resize(width, height, { fit, position: 'center' })
      .webp({ quality })
      .toFile(outputPath.replace(/\.(jpg|jpeg|png)$/i, '.webp'));
    
    // AVIF version (better compression)
    await sharp(inputPath)
      .resize(width, height, { fit, position: 'center' })
      .avif({ quality: avifQuality })
      .toFile(outputPath.replace(/\.(jpg|jpeg|png)$/i, '.avif'));
    
    console.log(`✅ Optimized: ${path.basename(outputPath)}`);
    return true;
  } catch (e) {
    console.error(`❌ Failed ${path.basename(inputPath)}:`, e.message);
    return false;
  }
}

async function optimizeLogo(inputPath, outputDir, name) {
  try {
    // Create multiple sizes for favicon
    const sizes = [16, 32, 48, 192, 512];
    for (const size of sizes) {
      await sharp(inputPath)
        .resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
        .png()
        .toFile(path.join(outputDir, `${name}-${size}.png`));
    }
    // Apple touch icon
    await sharp(inputPath)
      .resize(180, 180, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toFile(path.join(outputDir, `${name}-apple-touch-icon.png`));
    // SVG favicon (simple)
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><image href="data:image/png;base64,${fs.readFileSync(path.join(outputDir, `${name}-32.png`)).toString('base64')}" width="32" height="32"/></svg>`;
    fs.writeFileSync(path.join(outputDir, `${name}.svg`), svg);
    
    console.log(`✅ Logo optimized: ${name}`);
  } catch (e) {
    console.error(`❌ Logo failed:`, e.message);
  }
}

async function main() {
  console.log('🚀 Starting media optimization...\n');

  // Ensure output directories
  await ensureDir(path.join(publicRoot, 'images', 'home'));
  await ensureDir(path.join(publicRoot, 'images', 'experiences'));
  await ensureDir(path.join(publicRoot, 'brand'));

  // ==================== HERO IMAGES ====================
  console.log('\n📸 Processing HERO images...');
  const heroImages = [
    { src: 'camp.jpg', name: 'hero-1' },
    { src: 'cascada.jpg', name: 'hero-2' },
    { src: 'chimenea.jpg', name: 'hero-3' },
    { src: 'comunidad.jpg', name: 'hero-4' },
    { src: 'perro.jpg', name: 'hero-5' },
    { src: 'slack.jpg', name: 'hero-6' },
    { src: 'valle.jpg', name: 'hero-7' },
    { src: 'yoga.jpg', name: 'hero-8' },
  ];

  for (const img of heroImages) {
    const inputPath = path.join(mediaRoot, 'home', img.src);
    const outputPath = path.join(publicRoot, 'images', 'home', `${img.name}.webp`);
    await optimizeImage(inputPath, outputPath, { width: 1920, height: 1080 });
  }

  // ==================== LOGOS ====================
  console.log('\n🏷️ Processing LOGOS...');
  await optimizeLogo(
    path.join(mediaRoot, 'logo', 'logo n.png'), // black logo
    path.join(publicRoot, 'brand'),
    'logo-dark'
  );
  await optimizeLogo(
    path.join(mediaRoot, 'logo', 'logo b.png'), // white logo
    path.join(publicRoot, 'brand'),
    'logo-light'
  );

  // ==================== EXPERIENCE IMAGES ====================
  console.log('\n🎒 Processing EXPERIENCE images...');
  
  // Map of experience -> source folder & selected images
  const experienceImages = {
    'escalada-pachar': {
      folder: 'roca/ROCA/Pitumarca',
      name: 'pachar',
      options: { width: 800, height: 600 },
    },
    'escalada-pitumarca': {
      folder: 'roca/ROCA/Pitumarca',
      name: 'pitumarca',
      options: { width: 800, height: 600 },
    },
    'trekking-pumahuanca': {
      folder: 'roca/ROCA/Boulder y Banya en Pumahuanca 2024',
      name: 'pumahuanca',
      options: { width: 800, height: 600 },
    },
    'hostal-urubamba': {
      folder: 'hostal',
      name: 'hostal',
      options: { width: 800, height: 600 },
    },
    'gimnasio-escalada': {
      folder: 'niños',
      name: 'gimnasio',
      options: { width: 800, height: 600 },
    },
    'eventos-2025': {
      folder: 'eventos',
      name: 'eventos',
      options: { width: 800, height: 600 },
    },
  };

  for (const [expId, config] of Object.entries(experienceImages)) {
    const folderPath = path.join(mediaRoot, config.folder);
    if (!fs.existsSync(folderPath)) {
      console.log(`⚠️ Folder not found: ${folderPath}`);
      continue;
    }
    
    const files = fs.readdirSync(folderPath)
      .filter(f => /\.(jpg|jpeg|png)$/i.test(f))
      .sort();
    
    if (files.length === 0) {
      console.log(`⚠️ No images in: ${folderPath}`);
      continue;
    }
    
    // Use first image for now
    const firstFile = files[0];
    const inputPath = path.join(folderPath, firstFile);
    const outputPath = path.join(publicRoot, 'images', 'experiences', `${config.name}.webp`);
    await optimizeImage(inputPath, outputPath, config.options);
  }

  // ==================== GENERATE HERO MANIFEST ====================
  console.log('\n📋 Generating hero manifest...');
  
  // Determine logo variant based on image brightness (simplified - using dark for darker images)
  const heroManifest = [
    {
      src: '/images/home/hero-1.webp',
      alt: 'Campamento en la naturaleza del Valle Sagrado',
      logoVariant: 'light',
      focalPoint: { x: 0.5, y: 0.4 },
      width: 1920,
      height: 1080,
    },
    {
      src: '/images/home/hero-2.webp',
      alt: 'Cascada en el Valle Sagrado',
      logoVariant: 'light',
      focalPoint: { x: 0.5, y: 0.4 },
      width: 1920,
      height: 1080,
    },
    {
      src: '/images/home/hero-3.webp',
      alt: 'Chimenea acogedora en hostal de montaña',
      logoVariant: 'dark',
      focalPoint: { x: 0.5, y: 0.5 },
      width: 1920,
      height: 1080,
    },
    {
      src: '/images/home/hero-4.webp',
      alt: 'Comunidad de escaladores en el Valle Sagrado',
      logoVariant: 'light',
      focalPoint: { x: 0.5, y: 0.4 },
      width: 1920,
      height: 1080,
    },
    {
      src: '/images/home/hero-5.webp',
      alt: 'Perro en paisaje andino del Valle Sagrado',
      logoVariant: 'light',
      focalPoint: { x: 0.5, y: 0.5 },
      width: 1920,
      height: 1080,
    },
    {
      src: '/images/home/hero-6.webp',
      alt: 'Slackline en la montaña',
      logoVariant: 'light',
      focalPoint: { x: 0.5, y: 0.5 },
      width: 1920,
      height: 1080,
    },
    {
      src: '/images/home/hero-7.webp',
      alt: 'Valle Sagrado con montañas andinas',
      logoVariant: 'dark',
      focalPoint: { x: 0.5, y: 0.3 },
      width: 1920,
      height: 1080,
    },
    {
      src: '/images/home/hero-8.webp',
      alt: 'Yoga en la naturaleza del Valle Sagrado',
      logoVariant: 'light',
      focalPoint: { x: 0.5, y: 0.4 },
      width: 1920,
      height: 1080,
    },
  ];

  const manifestContent = `/**
 * Hero Image Manifest - Auto-generated from media optimization
 */
export interface HeroAsset {
  src: string;
  alt: string;
  logoVariant: 'light' | 'dark';
  focalPoint?: { x: number; y: number };
  width: number;
  height: number;
}

export const heroManifest: HeroAsset[] = ${JSON.stringify(heroManifest, null, 2)};

export function selectRandomHero(): HeroAsset {
  const idx = getRandomIndex(heroManifest.length);
  return heroManifest[idx];
}

function getRandomIndex(max: number): number {
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const array = new Uint32Array(1);
    crypto.getRandomValues(array);
    return array[0] % max;
  }
  return Math.floor(Math.random() * max);
}

export function getAllHeroAssets(): HeroAsset[] {
  return [...heroManifest];
}
`;

  fs.writeFileSync(
    path.join('/home/chavanat0r/projects/tepuy-hub/src/utils/heroManifest.ts'),
    manifestContent
  );
  console.log('✅ Hero manifest generated');

  // ==================== GENERATE EXPERIENCE IMAGES MANIFEST ====================
  const experienceManifest = {
    'escalada-pachar': { src: '/images/experiences/pachar.webp', alt: 'Escalada deportiva en Pachar, Valle Sagrado' },
    'escalada-pitumarca': { src: '/images/experiences/pitumarca.webp', alt: 'Escalada deportiva en Pitumarca, formaciones de caliza' },
    'trekking-pumahuanca': { src: '/images/experiences/pumahuanca.webp', alt: 'Trekking y banya en Pumahuanca, camping en montaña' },
    'hostal-urubamba': { src: '/images/experiences/hostal.webp', alt: 'Hostal Tepuy en Urubamba, Valle Sagrado' },
    'gimnasio-escalada': { src: '/images/experiences/gimnasio.webp', alt: 'Gimnasio de escalada Tepuy, muro de boulder y vías' },
    'eventos-2025': { src: '/images/experiences/eventos.webp', alt: 'Eventos y comunidad Tepuy, cumpleaños y competencias' },
  };

  // Update experiences.ts with new image paths
  const experiencesPath = '/home/chavanat0r/projects/tepuy-hub/src/data/experiences.ts';
  let experiencesContent = fs.readFileSync(experiencesPath, 'utf-8');
  
  for (const [expId, img] of Object.entries(experienceManifest)) {
    const regex = new RegExp(`id: '${expId}'[\\s\\S]*?image:\\s*\\{[\\s\\S]*?src:\\s*['"][^'"]*['"]`);
    const replacement = `image: {\n      src: '${img.src}',\n      alt: '${img.alt}'`;
    experiencesContent = experiencesContent.replace(
      new RegExp(`(id: '${expId}'[\\s\\S]*?image:\\s*\\{[\\s\\S]*?src:\\s*)['"][^'"]*['"]`),
      `$1'${img.src}'`
    );
  }
  
  fs.writeFileSync(experiencesPath, experiencesContent);
  console.log('✅ Experience images updated in data file');

  console.log('\n✅ All media optimization complete!');
}

main().catch(console.error);
