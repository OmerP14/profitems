import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import cspSatirIci from './csp-satir-ici.mjs';
import { readdirSync, readFileSync } from 'node:fs';

// Sitenin adresi: canonical linkler, sitemap.xml ve paylaşım görselleri bundan üretilir.
// Geçici olarak başka bir adres denemek için .env dosyasına SITE_URL=https://... yazılabilir.
// www is the main address on Vercel; profitems.com redirects to it (308)
const site = process.env.SITE_URL || 'https://www.profitems.com';

// sitemap.xml'de blog yazılarının tarihi (lastmod): yazının "guncelleme" ya da "tarih" satırından okunur
const blogKlasoru = new URL('./src/content/blog/', import.meta.url);
const yaziTarihleri = Object.fromEntries(readdirSync(blogKlasoru).filter(f => f.endsWith('.md')).map(f => {
  const ust = readFileSync(new URL(f, blogKlasoru), 'utf8').split('---')[1] ?? '';
  const tarih = ust.match(/^guncelleme:\s*["']?([\d-]+)/m)?.[1] ?? ust.match(/^tarih:\s*["']?([\d-]+)/m)?.[1];
  return [`/blog/${f.replace(/\.md$/, '')}`, tarih];
}));
const sonYazi = Object.values(yaziTarihleri).filter(Boolean).sort().at(-1);
const sitemapTarihi = item => {
  const yol = new URL(item.url).pathname.replace(/\/$/, '');
  const tarih = yaziTarihleri[yol] ?? (yol === '/blog' ? sonYazi : undefined);
  if (tarih) item.lastmod = new Date(tarih).toISOString();
  return item;
};

export default defineConfig({
  site,
  // one address per page, without a trailing slash (/hizmetler), the same in links, canonical tags and the sitemap
  trailingSlash: 'never',
  // styles are small, so they ship inside each page: no extra request holds up the first paint
  build: { format: 'file', inlineStylesheets: 'always' },
  integrations: [...(site ? [sitemap({ filter: p => !p.includes('/404'), serialize: sitemapTarihi })] : []), cspSatirIci()],
  devToolbar: { enabled: false },
  // blog posts have no code blocks; Shiki's inline styles would clash with the CSP anyway
  markdown: { syntaxHighlight: false },
  // Content Security Policy: every page lists the exact scripts and styles it may run (by hash); anything injected is refused.
  // Meta Pixel: its script comes from connect.facebook.net and reports to www.facebook.com.
  // Google Tag Manager (only after consent): gtm.js and gtag.js come from *.googletagmanager.com, GA4 reports to
  // *.google-analytics.com / *.analytics.google.com (Google's CSP guide for GTM + GA4).
  // The 3D figure needs WebAssembly and blob images (mesh decoder, textures); the contact map is the only outside frame.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data: blob: https://www.facebook.com https://*.google-analytics.com https://*.googletagmanager.com",
        "media-src 'self'",
        "font-src 'self'",
        "connect-src 'self' blob: data: https://www.facebook.com https://connect.facebook.net https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
        "worker-src 'self' blob:",
        'frame-src https://www.google.com',
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
      scriptDirective: { resources: ["'self'", "'wasm-unsafe-eval'", 'https://connect.facebook.net', 'https://*.googletagmanager.com'] },
      // small style="" attributes (photo focal points, bar widths) are allowed; <style> blocks stay hash-checked
      // (each kind listed separately: a style-src-elem/-attr line replaces style-src for its scope, browsers do not fall back)
      styleDirective: { resources: [{ resource: "'self'", kind: 'element' }, { resource: "'unsafe-inline'", kind: 'attribute' }] },
    },
  },
  // the 3D engine is one lazy chunk (~590 KB, loaded only near the EMS story)
  vite: {
    build: { chunkSizeWarningLimit: 700 },
    // pre-bundle the libraries up front, so the dev server never re-optimises them mid-session
    // (that is what causes "504 Outdated Optimize Dep" in the browser)
    optimizeDeps: { include: ['motion', 'three', 'three/addons/loaders/GLTFLoader.js', 'three/addons/libs/meshopt_decoder.module.js'] },
  },
});
