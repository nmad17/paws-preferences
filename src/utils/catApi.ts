import { Cat } from '../types/cat';

const CAT_PERSONALITIES = [
  { name: 'Mochi', tagline: 'professional napper' },
  { name: 'Luna', tagline: 'midnight zoomies enthusiast' },
  { name: 'Biscuit', tagline: 'bread-making specialist' },
  { name: 'Whiskers', tagline: 'curtain climbing champion' },
  { name: 'Cleo', tagline: 'demands pets immediately' },
  { name: 'Simba', tagline: 'thinks they are a lion' },
  { name: 'Pepper', tagline: 'keyboard walking expert' },
  { name: 'Noodle', tagline: 'certified liquid cat' },
  { name: 'Oreo', tagline: '3am concert vocalist' },
  { name: 'Ginger', tagline: 'professional judger' },
  { name: 'Shadow', tagline: 'box inspector general' },
  { name: 'Maple', tagline: 'treat negotiator' },
  { name: 'Cosmo', tagline: 'gravity researcher' },
  { name: 'Olive', tagline: 'plant pot enthusiast' },
  { name: 'Bean', tagline: 'toe bean model' },
  { name: 'Pickles', tagline: 'door dash supervisor' },
  { name: 'Mittens', tagline: 'sock thief extraordinaire' },
  { name: 'Pumpkin', tagline: 'lap monopolizer' },
  { name: 'Ziggy', tagline: 'laser pointer PhD' },
  { name: 'Tofu', tagline: 'professional derp face' },
];

export function generateCats(count: number = 20): Cat[] {
  const timestamp = Date.now();
  
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    name: CAT_PERSONALITIES[i % CAT_PERSONALITIES.length].name,
    tagline: CAT_PERSONALITIES[i % CAT_PERSONALITIES.length].tagline,
    imageUrl: `https://cataas.com/cat?t=${timestamp}_${i}`,
  }));
}

export function preloadCatImages(cats: Cat[], startIndex: number, count: number = 3): void {
  for (let i = startIndex; i < Math.min(startIndex + count, cats.length); i++) {
    const img = new Image();
    img.src = cats[i].imageUrl;
  }
}

export function getFallbackImageUrl(): string {
  return `https://cataas.com/cat?fallback=${Date.now()}`;
}
