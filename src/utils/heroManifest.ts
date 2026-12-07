/**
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

export const heroManifest: HeroAsset[] = [
  {
    "src": "/images/home/hero-1.webp",
    "alt": "Campamento en la naturaleza del Valle Sagrado",
    "logoVariant": "light",
    "focalPoint": {
      "x": 0.5,
      "y": 0.4
    },
    "width": 1920,
    "height": 1080
  },
  {
    "src": "/images/home/hero-2.webp",
    "alt": "Cascada en el Valle Sagrado",
    "logoVariant": "light",
    "focalPoint": {
      "x": 0.5,
      "y": 0.4
    },
    "width": 1920,
    "height": 1080
  },
  {
    "src": "/images/home/hero-3.webp",
    "alt": "Chimenea acogedora en hostal de montaña",
    "logoVariant": "dark",
    "focalPoint": {
      "x": 0.5,
      "y": 0.5
    },
    "width": 1920,
    "height": 1080
  },
  {
    "src": "/images/home/hero-4.webp",
    "alt": "Comunidad de escaladores en el Valle Sagrado",
    "logoVariant": "light",
    "focalPoint": {
      "x": 0.5,
      "y": 0.4
    },
    "width": 1920,
    "height": 1080
  },
  {
    "src": "/images/home/hero-5.webp",
    "alt": "Perro en paisaje andino del Valle Sagrado",
    "logoVariant": "light",
    "focalPoint": {
      "x": 0.5,
      "y": 0.5
    },
    "width": 1920,
    "height": 1080
  },
  {
    "src": "/images/home/hero-6.webp",
    "alt": "Slackline en la montaña",
    "logoVariant": "light",
    "focalPoint": {
      "x": 0.5,
      "y": 0.5
    },
    "width": 1920,
    "height": 1080
  },
  {
    "src": "/images/home/hero-7.webp",
    "alt": "Valle Sagrado con montañas andinas",
    "logoVariant": "dark",
    "focalPoint": {
      "x": 0.5,
      "y": 0.3
    },
    "width": 1920,
    "height": 1080
  },
  {
    "src": "/images/home/hero-8.webp",
    "alt": "Yoga en la naturaleza del Valle Sagrado",
    "logoVariant": "light",
    "focalPoint": {
      "x": 0.5,
      "y": 0.4
    },
    "width": 1920,
    "height": 1080
  }
];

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
