// KVKK aydınlatma metni ve çerez politikası sayfalarının ayarları.
// Metinler yayında (26 Ekim 2026). `taslak: true` yapılırsa sayfalara "taslak" uyarısı geri gelir.
// Veri sorumlusunun vergi levhasındaki adı öğrenilince aşağıya yazılmalı; o zamana kadar "Profit EMS" yazar.

export const yasal = {
  taslak: false,
  // İşletmenin vergi levhasındaki tam adı/unvanı (şahıs işletmesiyse sahibinin adı soyadı). Boşsa "Profit EMS" yazılır.
  veriSorumlusu: '',
  // KVKK başvuruları için e-posta adresi. Boşsa yalnızca posta adresi gösterilir.
  eposta: 'malibademci528@gmail.com',
  // Siteyi barındıran firma (vercel.json: site Vercel'de yayında)
  hosting: 'Vercel Inc.',
  // Randevu SMS'lerini gönderen firmanın adı. Boşsa yalnızca "SMS gönderim hizmeti sağlayıcısı" yazılır.
  smsSaglayici: '',
  // Sağlık bilgisi için açık rızanın nasıl alındığı, KVKK sayfasında olduğu gibi görünecek tam cümle(ler).
  // Örnek biçim: "İlk seanstan önce ... ile açık rızanı alırız." Boşsa bu paragraf görünmez.
  saglikRiza: '',
  // Metinlerin son güncellendiği tarih
  guncelleme: '11 Aralık 2026',
};
