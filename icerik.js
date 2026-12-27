// Yapay zekâ sayfasındaki liste buradan gelir.
//
// Yeni bir şey eklemek için:
//   1. Dosyalarını bu depoya bir klasör olarak at. Örnek: ornek-klasor/index.html
//   2. Aşağıdaki köşeli parantezin içine bir kayıt ekle:
//
//   { ad: 'Görünecek ad', aciklama: 'Kısa açıklama', adres: 'ornek-klasor/', konu: '7. sınıf' },
//
// ad ve adres zorunlu. aciklama, konu ve tarih ('2027-01-15') isteğe bağlı.
// Konu yazarsan listenin üstünde filtre düğmeleri çıkar. Tarih yazarsan en yeni kayıt başa gelir.
//
// Kartta resim çıksın istersen klasörüne kapak.jpg koy (1280x800) ve satıra ekle: resim: 'ornek-klasor/kapak.jpg'

window.ICERIK = [
  {ad: "1. Telefonun seni görmüyor", aciklama: "Makine nasıl görür? Telefonun binlerce fotoğrafın arasından seni buluyor ama yüzünü hiç görmedi. Piksel, sayı, kenar ve katman.", adres: "makine-nasil-gorur/", konu: "Video dizisi", resim: "makine-nasil-gorur/kapak.jpg"},
  {ad: "2. Bu robot bin kez düştü", aciklama: "Makine nasıl öğrenir? Bin düşüş, bin birinci denemede yürüyüş. Makine hatasını ölçerek nasıl öğreniyor, ne zaman ezberliyor?", adres: "makine-nasil-ogrenir/", konu: "Video dizisi", resim: "makine-nasil-ogrenir/kapak.jpg"},
  {ad: "3. Tek işi sıradaki kelimeyi bulmak", aciklama: "Sohbet botu nasıl konuşur? Damlaya damlaya... Cümleyi içinden tamamladın. Sohbet botu da buna çok benzer bir iş yapıyor.", adres: "sohbet-botu-nasil-konusur/", konu: "Video dizisi", resim: "sohbet-botu-nasil-konusur/kapak.jpg"},
  {ad: "4. Öyle bir kitap yok", aciklama: "Yapay zekâ neden uydurur? Yazarını, basım yılını, konusunu söyledi. Kitap hiç yazılmamıştı. Halüsinasyon, yanlılık ve sahte videolar.", adres: "yapay-zeka-neden-uydurur/", konu: "Video dizisi", resim: "yapay-zeka-neden-uydurur/kapak.jpg"},
  {ad: "5. Sıradaki videoyu kim seçti?", aciklama: "Yapay zekâ seni ne kadar tanıyor? Bir video izleyecektin, bir saat geçti. Öneri sistemi seni nasıl tanıyor ve onu nasıl eğitirsin?", adres: "siradaki-videoyu-kim-secti/", konu: "Video dizisi", resim: "siradaki-videoyu-kim-secti/kapak.jpg"},
  {ad: "1. Ev istedin, şato geldi", aciklama: "Yapay zekâdan nasıl istenir? Aynı cümleyi üç kişi yazdı, üç ayrı ev çıktı. İyi bir isteğin beş parçası ve önce plan istemenin faydası.", adres: "yapay-zekadan-nasil-istenir/", konu: "Yapay zekâya iş yaptırmak", resim: "yapay-zekadan-nasil-istenir/kapak.jpg"},
  {ad: "2. Her sabah seni unutan yardımcı", aciklama: "Yapay zekâ neden unutur? Dün saatlerce konuştunuz, bugün seni tanımıyor. Dört kısa dosya ve bir kapı notuyla ona hafıza kurmak.", adres: "yapay-zeka-neden-unutur/", konu: "Yapay zekâya iş yaptırmak", resim: "yapay-zeka-neden-unutur/kapak.jpg"},
  {ad: "3. Bir kez anlat, yüz kez yapsın", aciklama: "Yapay zekâya beceri nasıl öğretilir? Aynı kuralı üçüncü kez anlatıyorsan dur ve kaydet. Beceri nedir, etiketi neden tarif kadar önemli?", adres: "yapay-zekaya-beceri-ogretmek/", konu: "Yapay zekâya iş yaptırmak", resim: "yapay-zekaya-beceri-ogretmek/kapak.jpg"},
  {ad: "4. Anahtarı kime verdin?", aciklama: "Yapay zekâ ajanı nedir? Robot odayı topladı, ödev de kumbara da çöpte. Ajan nedir, ona hangi yetki verilir, hangisi sende kalır?", adres: "yapay-zeka-ajani-nedir/", konu: "Yapay zekâya iş yaptırmak", resim: "yapay-zeka-ajani-nedir/kapak.jpg"},
  {ad: "5. Kendi ödevine yüz verdi", aciklama: "Yapay zekâlar ekip olursa ne olur? Yazan yüz verdi, okuyan altı hata buldu. Yazar, denetçi ve şef: ajanlardan küçük bir ekip kurmak.", adres: "yapay-zeka-ajanlari-ekip-olursa/", konu: "Yapay zekâya iş yaptırmak", resim: "yapay-zeka-ajanlari-ekip-olursa/kapak.jpg"},
  {ad: "6. Sen uyurken kim çalışıyor?", aciklama: "Yapay zekâ kendi kendine nasıl başlar? Saat gece üç, masanda biri çalışıyor. Döngü, zamanlanmış görev ve bulut; bir de geçmemesi gereken kırmızı çizgi.", adres: "sen-uyurken-calisan-yapay-zeka/", konu: "Yapay zekâya iş yaptırmak", resim: "sen-uyurken-calisan-yapay-zeka/kapak.jpg"},
];
