# Yapay zekâ

Yayın adresi: https://yapayzeka.btrehberilab.com.tr/

Bu depo Cloudflare Workers ile yayınlanır. `main` dalına atılan her değişiklik siteye kendiliğinden yansır.
Cloudflare ayarı: derleme komutu boş, yayınlama komutu `npx wrangler deploy`, kök klasör `/`.

## İçerik eklemek

1. Dosyalarını yeni bir klasör olarak ekle: `ornek-klasor/index.html`
2. `icerik.js` dosyasını aç, örnekteki gibi bir satır ekle.
3. Kartta resim çıksın istersen klasörüne 1280x800 boyutunda `kapak.jpg` koy, satıra `resim: 'ornek-klasor/kapak.jpg'` yaz.

Klasör adında Türkçe harf, boşluk ve büyük harf kullanma.
Kendi dosyalarını atarken kökteki `index.html` dosyasının üzerine yazma, yoksa bu sayfa kaybolur.

`tema` klasörü tasarımı taşır, silme.
