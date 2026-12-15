import { ekipYayinda } from './ekip';

// Her sayfanın Google'da görünen başlığı ve açıklaması. SEO çalışırken buradan düzenle.
// Başlık en fazla ~60, açıklama en fazla ~155 karakter olsun; ikisinde de "Konya" ve "EMS" geçsin.

export const seo: Record<string, { baslik: string; aciklama: string }> = {
  '/': {
    // what sets the studio apart, all of it shown on the site: the federation certificate (Ekibimiz/İletişim),
    // sessions run by a coach, about 25 minutes (EMS nedir? SSS), open every day
    baslik: 'Konya EMS Stüdyosu Selçuklu | Profit EMS – Belgeli Tesis',
    aciklama: "Selçuklu'da Türkiye Cimnastik Federasyonu belgeli EMS stüdyosu. Hoca eşliğinde yaklaşık 25 dakikalık seanslar, her gün 10:00–22:00. WhatsApp'tan randevu al.",
  },
  '/hizmetler': {
    baslik: 'Konya EMS Hizmetleri: Zayıflama, Sıkılaşma | Profit EMS',
    aciklama: "Konya Selçuklu'da zayıflama, incelme, sıkılaşma, kas geliştirme ve bel-boyun ağrıları için EMS antrenmanı. Seanslar hoca eşliğinde, yaklaşık 25 dakika.",
  },
  '/ems-nedir': {
    baslik: 'EMS Nedir, Nasıl Çalışır? | Profit EMS Konya Selçuklu',
    aciklama: "EMS nedir, nasıl çalışır, bir seans nasıl geçer? Konya Selçuklu'daki Profit EMS'ten EMS antrenmanı hakkında merak ettiğin her şey.",
  },
  '/blog': {
    baslik: 'EMS Blog: Antrenman, Seans ve Sağlık | Profit EMS Konya',
    aciklama: "EMS kaç seansta sonuç verir, zayıflatır mı, bel ağrısında yapılır mı, spor salonundan farkı ne? Konya Selçuklu'daki Profit EMS'ten kaynaklı yazılar.",
  },
  '/ekibimiz': {
    baslik: 'Ekibimiz: EMS Hocalarımız | Profit EMS Konya Selçuklu',
    aciklama: "Profit EMS'te seanslarını yöneten hocalarla tanış. Türkiye Cimnastik Federasyonu belgeli EMS stüdyosu, Konya Selçuklu. WhatsApp'tan randevu al.",
  },
  '/iletisim': {
    baslik: 'İletişim ve Konum | Profit EMS Konya Selçuklu',
    aciklama: "Profit EMS'e WhatsApp, telefon veya Instagram'dan ulaş. Kılınçarslan Mah., Urfa Sk., Şefik Can Cd. No:9C, Selçuklu/Konya. Her gün 10:00–22:00 açığız.",
  },
  '/404': {
    baslik: 'Sayfa bulunamadı | Profit EMS Konya',
    aciklama: "Aradığın sayfa bulunamadı. Profit EMS'in hizmetlerine, blog yazılarına ya da iletişim bilgilerine buradan ulaşabilirsin.",
  },
  '/kvkk': {
    baslik: 'KVKK Aydınlatma Metni | Profit EMS Konya',
    aciklama: "Profit EMS'in kişisel verilerini nasıl işlediği, hangi amaçla ve kimlerle paylaştığı ve KVKK kapsamındaki hakların. Konya Selçuklu.",
  },
  '/cerez-politikasi': {
    baslik: 'Çerez Politikası | Profit EMS Konya',
    aciklama: "Profit EMS web sitesinde hangi çerezlerin ve üçüncü taraf hizmetlerin kullanıldığı, bunları nasıl kapatabileceğin. Konya Selçuklu.",
  },
};

// Google Search Console / Bing Webmaster / Yandex Webmaster doğrulama kodları.
// "HTML etiketi" ("Meta etiketi") yöntemini seçince verilen <meta ... content="BURASI"> içindeki kodu tırnakların arasına yapıştır.
// Boş bırakılırsa sayfaya hiçbir şey eklenmez. (Search Console'da "Alan adı" mülkü DNS ile doğrulanırsa buna gerek kalmaz;
// Bing'e Search Console'dan "içe aktar" ile girilirse Bing koduna da gerek kalmaz.)
export const dogrulama = {
  google: '',
  bing: '',
  yandex: '6f5903fffbbfb88b',
};

// IndexNow anahtarı: Bing ve Yandex'e "bu sayfalar değişti" diye anında haber vermek için.
// Aynı ad ve içerikle public/ klasöründe bir .txt dosyası durur; ikisi birlikte değişmeli.
export const indexNowAnahtari = '5df50f55f58df3662459bb1afed47542';

// Menüde görünen sayfalar. Yeni sayfa bitince buraya eklenir.
export const menu = [
  { href: '/', etiket: 'Ana sayfa' },
  { href: '/hizmetler', etiket: 'Hizmetler' },
  { href: '/ems-nedir', etiket: 'EMS nedir?' },
  ...(ekipYayinda ? [{ href: '/ekibimiz', etiket: 'Ekibimiz' }] : []),
  { href: '/blog', etiket: 'Blog' },
  { href: '/iletisim', etiket: 'İletişim' },
];
