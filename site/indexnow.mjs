// Bing ve Yandex'e (IndexNow) sitedeki bütün sayfaları "güncel, gelip tara" diye bildirir.
// Ne zaman: yeni blog yazısı ya da sayfa değişikliği Vercel'de yayına çıktıktan sonra.
// Nasıl:   site klasöründe  npm run indexnow
// Sayfa listesi canlı sitenin sitemap'inden okunur; yani önce yayına çıkmış olmalı.
import { readFileSync } from 'node:fs';

const site = 'https://www.profitems.com';
const anahtar = readFileSync(new URL('./src/data/seo.ts', import.meta.url), 'utf8').match(/indexNowAnahtari = '([0-9a-f]+)'/)?.[1];
if (!anahtar) throw new Error('src/data/seo.ts içinde indexNowAnahtari bulunamadı');

const sitemap = await (await fetch(`${site}/sitemap-0.xml`)).text();
const adresler = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
if (!adresler.length) throw new Error('sitemap-0.xml içinde adres bulunamadı');

const cevap = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(site).host, key: anahtar, keyLocation: `${site}/${anahtar}.txt`, urlList: adresler }),
});
// 200 ya da 202: alındı. 403: anahtar dosyası sitede yok. 422: adresler bu siteye ait değil.
console.log(`${adresler.length} adres gönderildi → HTTP ${cevap.status}`);
if (!cevap.ok) process.exitCode = 1;
