# ALABORA

Tarayıcıda, gerçek insanlarla oynanan 5'e 5 taktik nişancı oyunu. Kurulum ve hesap gerekmez.

**Oyna:** https://runia0.github.io/alabora/

**Play in English:** https://runia0.github.io/alabora/en/ — a 5v5 shooter that runs in your browser, with surf and bunny hop tracks and a map workshop. No download, no account.

## Nasıl arkadaşlarınla oynarsın?
- **Hemen oyna:** Açık bir odaya katılır; yoksa yenisini kurar.
- **Oda kur:** Davet linkini gönder. Boş yerleri botlar doldurabilir.
- Oda sahibi çıkarsa oda sıradaki oyuncuya devredilir, skor korunur.

## İçinde neler var?
- **Haritalar:** Taşiskele (gün batımı), Değirmen (gece), Tersane (fırtına), 8 hazır parkur, her gün değişen parkur ve kendi haritanı yaptığın Atölye
- **Modlar:** Görev, Serbest, Fırtınanın Gözü, Herkes Tek, Silah Yarışı, Talim
- **Rüzgâr Sörfü:** Yelken rampaların yüzünde kayıp boşlukta süzüldüğün süre yarışı
- **Taş Sektirme:** Bunny hop parkurları; yere değdiğin an sek, taştan taşa git
- Normal maçlarda isteğe bağlı bunny hop hareketi
- 12 silah, 4 bomba, sesli sohbet, günlük görevler, seviyeler
- Dolap: 46 silah kaplaması (her silaha ayrı seçilir), 25 şapka, 11 kıyafet, 8 dans, 7 eleme efekti
- Türkçe ve İngilizce; dil menünün altından değişir
- Klavye ve fare, dokunmatik ekran, oyun kolu
- Bir kez açıldıktan sonra botlarla internetsiz de oynanır

## Topluluk
Atölye'de yaptığın haritayı herkes oynayabilir:
1. Parkuru yap, **Dene** ile kendin bitir.
2. **Yayımla**'ya bas. GitHub sayfası dolu gelir, yeşil düğmeye bas (ücretsiz GitHub hesabı gerekir).
3. Otomatik denetim haritayı ve koşu kaydını oyunun motoruyla sınar, sonucu aynı sayfaya yazar. Geçen harita birkaç dakikada oyundaki **Topluluk** ekranına düşer.

Beğeniler, konunun en üstündeki 👍 sayısıdır. Dünya rekorları da aynı yolla gönderilir. Hesabı olmayanlar parkurunu **Linki kopyala** ile doğrudan paylaşabilir.

**Yönetim:** Bir haritayı ya da rekoru kaldırmak için konusuna `kaldır` etiketini ekle. Denetim kuralları `tools/topluluk.mjs`, listeler `topluluk/` klasöründe.

## Teknik
Kod tek sayfada: `index.html`. Three.js (3D) ve PeerJS (WebRTC) `vendor/` klasöründe. Modeller, dokular, sesler ve yazı tipi `varlik/` klasöründe; hepsi ticari kullanıma açık, kaynak listesi `varlik/LISANS.txt`. Oyun, odayı kuranın tarayıcısında çalışır; ayrı bir sunucu yoktur.

runia0 dev.
