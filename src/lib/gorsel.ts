import { getImage } from 'astro:assets';

const svgMi = (src: ImageMetadata) => src.format === 'svg';

// Büyütme penceresi için büyük sürüm
export async function buyukSurum(src: ImageMetadata) {
  if (svgMi(src)) return src.src;
  return (await getImage({ src, width: Math.min(src.width, 2400), format: 'webp' })).src;
}

// Sosyal medya önizlemesi (Open Graph) için 1200x630 JPEG. SVG'den üretilmez.
export async function ogSurum(src?: ImageMetadata) {
  if (!src || svgMi(src)) return undefined;
  return (await getImage({ src, width: 1200, height: 630, format: 'jpeg' })).src;
}
