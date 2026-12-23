# ALABORA

Tarayıcıda, gerçek insanlarla oynanan 5'e 5 taktik nişancı oyunu. Kurulum ve hesap gerekmez.

**Oyna:** https://runia0.github.io/alabora/

**Play in English:** https://runia0.github.io/alabora/en/ — a 5v5 shooter that runs in your browser, with surf and bunny hop tracks and a map workshop. No download, no account.

![Alabora](og.jpg)

## Nasıl arkadaşlarınla oynarsın?
- **Oyna:** Açık bir odaya katılır; yoksa yenisini kurar.
- **Oda kur:** Davet linkini gönder. Boş yerleri botlar doldurabilir.
- Oda sahibi çıkarsa oda sıradaki oyuncuya devredilir, skor korunur.

## İçinde neler var?
- **Haritalar:** Liman, Değirmen, Tersane, 8 hazır parkur, her gün değişen parkur ve kendi haritanı yaptığın Atölye
- **Modlar:** Bomba modu, Takım savaşı, Bölge kontrolü, Tek başına, Silah yarışı, Nişan talimi
- **Sörf ve Bunny hop:** Süre yarışı parkurları. Normal maçlarda da bunny hop açılabilir
- **Silahlar:** AK-47, M4A1, Mosin, Lee-Enfield, VSS, RPK, Uzi, MAC-10, Pompalı, Desert Eagle, M1911, Bıçak; sis, flaş, el bombası, molotof
- **Müzik:** Rafael Krux, Alexander Nakarada, Bryan Teoh ve HoliznaCC0'dan 14 parça. Menüde ve sörfte baştan sona çalar; maçta alım süresinde, bombanın son 10 saniyesinde ve tur sonunda girer, çatışırken susar. Ayarlardan müzik kiti seçilir
- Sesli sohbet, günlük görevler, seviyeler, silah kaplamaları
- Türkçe ve İngilizce; dil menüden değişir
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
Kod tek sayfada: `index.html`. Three.js (3D) ve PeerJS (WebRTC) `vendor/` klasöründe. Modeller, dokular, sesler ve yazı tipi `varlik/` klasöründe; hepsi ticari kullanıma açık, kaynak listesi `varlik/LISANS.txt`. Müzikler `muzik/` klasöründe, yalnızca çalınacağı zaman iner. Oyun, odayı kuranın tarayıcısında çalışır; ayrı bir sunucu yoktur.

runia0 dev.
