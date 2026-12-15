// Blog yazılarını tarih sırasıyla getirir; taslaklar yayında gizlenir.
import { getCollection, type CollectionEntry } from 'astro:content';

export type Yazi = CollectionEntry<'blog'>;

export async function yazilar(): Promise<Yazi[]> {
  const hepsi = await getCollection('blog', y => !(import.meta.env.PROD && y.data.taslak));
  return hepsi.sort((a, b) => b.data.tarih.getTime() - a.data.tarih.getTime());
}

export const okumaSuresi = (y: Yazi) => Math.max(1, Math.ceil((y.body ?? '').split(/\s+/).length / 180));

// A cover's WebP copies (public/img/blog/<ad>-<genişlik>.webp, made from the original at these widths),
// so phones load a small file; the original JPG stays the social share image (og:image).
// A cover without copies (a new post) is shown as it is.
const kapakBoylari: Record<string, number[]> = {
  'ems-antrenor': [640, 960, 1440, 2000], 'ems-bel-boyun': [640, 960, 1440, 2000], 'ems-ilk-seans': [640, 960, 1440, 2000],
  'ems-yelek': [640, 960, 1440, 2000], 'ems-zayiflama': [640, 960, 1440, 2000], 'konya-mevlana': [640, 960, 1440],
};
export const kapakGorsel = (kapak: string) => {
  const m = kapak.match(/^\/img\/blog\/([a-z-]+)\.(jpg|webp)$/);
  const boylar = m && kapakBoylari[m[1]];
  if (!m || !boylar) return { src: kapak };
  const yol = (w: number) => `/img/blog/${m[1]}-${w}.webp`;
  // the original webp (konya-mevlana, 1600 px) joins as the widest copy
  const ekler = m[2] === 'webp' ? [`${kapak} 1600w`] : [];
  return { src: yol(boylar[1]), srcset: [...boylar.map(w => `${yol(w)} ${w}w`), ...ekler].join(', ') };
};

export const tarihYaz = (d: Date) =>
  new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Istanbul' }).format(d);
