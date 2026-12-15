// "EMS Nedir?" sayfasının metinleri. Soru eklemek ya da cevabı değiştirmek için sadece bu dosyayı düzenle;
// sayfa ve Google'a giden "sık sorulan sorular" bilgisi buradan beslenir.
// Sağlıkla ilgili iddialarda ölçülü kal: tedavi vaadi yok, gerektiğinde doktora yönlendir.

// Bir seansın genel akışı (işletmeye özel süre ve sayı bilgisi gelince güncellenir)
export const seansAkisi = [
  { baslik: 'Randevun SMS ile gelir', metin: "Randevu aldığında seansının günü ve saati telefonuna SMS olarak gelir. Seans günü, randevundan 4 saat önce bir hatırlatma SMS'i daha gönderilir." },
  { baslik: 'Programını planlarız', metin: 'Hedefini konuşur, sana uygun EMS programını birlikte planlarız. Varsa sağlık durumunu da bu aşamada değerlendiririz.' },
  { baslik: 'Kıyafeti giyersin', metin: 'Pedleri taşıyan EMS kıyafeti üstüne oturtulur, pedler büyük kas gruplarının üstüne gelir.' },
  { baslik: 'Cihaz ayarlanır', metin: 'Uyarı düşük başlar ve rahat ettiğin seviyeye kadar yavaş yavaş artırılır.' },
  { baslik: 'Hareket edersin', metin: 'Squat, lunge gibi basit hareketleri eğitmen eşliğinde yaparsın. Kaslar uyarıyla birlikte çalışır.' },
  { baslik: 'Seans biter', metin: 'Kıyafet çıkarılır. Gün içinde bol su içmeni öneririz.' },
];

// EMS'yi kimler yapabilir. Değişirse sadece burayı düzenle; SSS, asistan buradan beslenir.
// Kaynak: DIN 33961-5 mutlak ve göreli kontrendikasyonları (Kemmler ve ark., Dtsch Z Sportmed 2019;70:278–282, Tablo 1–2)
// ve göreli kontrendikasyonda yazılı hekim onayı (Kemmler ve ark., Front Physiol 2023;14:1174103, 4.2/5).
// Diyabet ve kanser için güncel değerlendirme: https://doi.org/10.3389/fspor.2024.1371723
export const kimlerYapabilir = "EMS herkese uygun değildir. Kalp pili ya da vücutta elektronik implant, hamilelik, kalp ritim bozukluğu, tedavi edilmemiş yüksek tansiyon, epilepsi gibi nörolojik hastalıklar, kanama bozuklukları, karın ya da kasık fıtığı ve ateşli ya da iltihaplı akut hastalıklar, EMS stüdyoları için hazırlanan DIN 33961-5 standardında EMS'e engel durumlar arasında sayılıyor. Diyabet, kanser, kalp-damar ya da böbrek hastalığı, fıtıklaşmış disk gibi durumlarda başlamadan önce doktor onayı gerekir. Randevu alırken sağlık durumunu ve düzenli kullandığın ilaçları mutlaka söyle; durumuna göre önce bir doktorun ya da uzmanın değerlendirmesi gerekebilir.";

export const sss = [
  {
    soru: 'EMS acıtır mı?',
    cevap: 'Acıtmaz. Kaslarında karıncalanma ve güçlü bir kasılma hissedersin. Uyarı düşük başlar, eğitmen seninle konuşarak yavaş yavaş artırır; rahatsız olursan hemen düşürülür.',
  },
  {
    soru: 'Daha önce hiç spor yapmadım, EMS yapabilir miyim?',
    cevap: 'Spor geçmişi şart değil. Önce sağlık durumunun EMS için uygun olup olmadığı değerlendirilir. Seanstaki hareketler squat, lunge gibi basit hareketlerdir ve uyarının şiddeti sana göre ayarlanır.',
  },
  {
    soru: 'EMS tek başına kilo verdirir mi?',
    cevap: 'Hayır. EMS kasları çalıştırır; kilo verme hedefini düzenli antrenman ve dengeli beslenmeyle birlikte destekler.',
  },
  {
    soru: 'Sonuç ne zaman görülür?',
    cevap: 'Kişiden kişiye değişir. Başlangıç seviyen, seanslara ne kadar düzenli geldiğin ve beslenmen sonucu belirler.',
  },
  {
    soru: 'Seanstan sonra kas ağrısı olur mu?',
    cevap: 'İlk seanslardan sonra, normal bir antrenmandan sonraki gibi kas ağrısı olabilir. Kasların alıştıkça azalır.',
  },
  {
    soru: 'Seansa ne giyerim, yanımda ne getirmeliyim?',
    cevap: 'Pedleri taşıyan EMS kıyafetini salonda giyersin. Altına ne giyeceğini ve yanına ne alman gerektiğini randevu alırken söyleriz.',
  },
  {
    soru: 'Bir seans ne kadar sürer, haftada kaç kez gelmeliyim?',
    // Sıklık: Kemmler ve ark., Front Physiol 2023;14:1174103, 4.4/6–7
    cevap: 'Seanslarımız genellikle 25 dakika sürer. Uluslararası yönerge ilk 8–10 hafta boyunca haftada en fazla bir seans önerir. Bu dönemde düşük şiddetle başlanmalı ve tüm vücut EMS uygulaması 20 dakikayı aşmamalıdır. Sonrasında yoğun seanslar arasında en az 4 gün ara bırakılmalıdır. Planını hedefine ve sağlık durumuna göre birlikte belirleriz; bilgi almak için WhatsApp\'tan yazabilirsin.',
  },
  {
    // Dünya Sağlık Örgütü 2020 fiziksel aktivite yönergesi (Bull ve ark., Br J Sports Med 2020;54:1451–1462)
    soru: 'EMS, spor salonu ya da fitness antrenmanının yerini tutar mı?',
    cevap: "Tam olarak değil; ikisi farklı şeyler. EMS seansında kasların hareket ederken pedlerden gelen uyarıyla daha yoğun çalışır ve seans hoca eşliğinde yaklaşık 25 dakika sürer. Dünya Sağlık Örgütü yetişkinlere haftada en az 150 dakika orta tempolu hareket (tempolu yürüyüş gibi) ve haftada en az 2 gün kas güçlendirme öneriyor. EMS seansı bunun kas güçlendirme tarafında yer alabilir; yürüyüş gibi günlük hareketin yerine geçmez. Spor salonuna da gidiyorsan EMS'i programına nasıl ekleyeceğini hocanla birlikte planlayabilirsin.",
  },
  {
    soru: 'Bel ya da boyun ağrım var, EMS yapabilir miyim?',
    cevap: 'Sırt, bel ve omuz çevresindeki kasları güçlendirmeye odaklanan çalışmalar yapıyoruz. Ağrın varsa başlamadan önce doktoruna danışmanı öneririz.',
  },
  {
    id: 'kimler', // eski "Kimler yapmamalı?" bağlantıları (/ems-nedir#kimler) bu soruyu açar
    soru: 'EMS herkese uygun mu?',
    cevap: kimlerYapabilir,
  },
  {
    soru: 'Randevumu nasıl hatırlayacağım?',
    cevap: "Randevu aldığında seansının günü ve saati telefonuna SMS olarak gelir. Seans günü, randevundan 4 saat önce bir hatırlatma SMS'i daha gönderilir.",
  },
  {
    soru: 'Fiyatlar ne kadar?',
    cevap: 'Güncel fiyatları WhatsApp\'tan ya da telefonla sorabilirsin.',
  },
];
