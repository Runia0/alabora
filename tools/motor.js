// Oyunun harita ve parkur motoru (build.py üretir); topluluk denetimi bunu kullanır.
// ───────────────────────── dil: Türkçe asıl metin, İngilizce karşılık ─────────────────────────
// Oyundaki her görünen metin dl() içinden geçer. Türkçede aynen döner; İngilizcede önce sözlüğe, sonra kalıplara bakılır.
// Çeviri ekranda yapılır: aynı odadaki iki oyuncu aynı mesajı kendi dilinde görür.
var LANG = typeof document === 'undefined' ? 'tr' : (() => {
  try { const q = new URLSearchParams(location.search).get('lang'); if (q === 'en' || q === 'tr') { localStorage.setItem('imbat-dil', q); return q; } const s = localStorage.getItem('imbat-dil'); if (s === 'en' || s === 'tr') return s; } catch {}
  try { if (/Istanbul|Turkey/.test(Intl.DateTimeFormat().resolvedOptions().timeZone)) return 'tr'; } catch {} return (navigator.languages || [navigator.language || 'tr']).some(l => /^tr/i.test(l)) ? 'tr' : 'en';
})(), EN = LANG === 'en', LOC = EN ? 'en' : 'tr', DC = EN ? '.' : ',';
var NAMES = new Set(), _lm = new Map();
var SOZ = {
  'Şimşek': 'Lightning',
  'Saldıranlar kazandı': 'Attackers win', 'Savunanlar kazandı': 'Defenders win',
  'Kaplama': 'Finish', 'Standart': 'Standard', 'Haki': 'Olive', 'Mat siyah': 'Matte black', 'Kamuflaj': 'Camo', 'Arazi haritası': 'Topographic', 'Ebru mavi': 'Marbled blue', 'Buz': 'Ice', 'Ebru kızıl': 'Marbled red', 'Görünüm 1': 'Outfit 1', 'Görünüm 2': 'Outfit 2', 'Görünüm 3': 'Outfit 3', 'Otur': 'Sit',
  'Sörf ve bunny hop': 'Surf and bunny hop', 'Görünüm': 'Outfit', 'Konuş': 'Talk',
  'Savunanlar': 'Defenders',  'Saldıranlar': 'Attackers',  'Dokular ve eşyalar: Poly Haven. Silahlar: OpenGameArt. Karakterler: MakeHuman. Hareketler: Quaternius. Silah sesleri: The Free Firearm Sound Library. Müzik: Rafael Krux, Alexander Nakarada, Bryan Teoh, HoliznaCC0.': 'Textures and props: Poly Haven. Weapons: OpenGameArt. Characters: MakeHuman. Animations: Quaternius. Gun sounds: The Free Firearm Sound Library. Music: Rafael Krux, Alexander Nakarada, Bryan Teoh, HoliznaCC0.',
  'Müzik': 'Music', 'Müzik kiti': 'Music kit', 'Karışık: her maçta başka': 'Mix: a new one every match', 'Sinema: Rafael Krux': 'Cinematic: Rafael Krux', 'Metal: Alexander Nakarada': 'Metal: Alexander Nakarada', 'Soygun: Bryan Teoh': 'Heist: Bryan Teoh', 'Retro: HoliznaCC0': 'Retro: HoliznaCC0', 'Sıradaki parça': 'Next track', 'Sonraki': 'Next', 'Müziği kapat': 'Music off', 'Müziği aç': 'Music on', 'Tam liste': 'Full list', 'Ortam sesi': 'Ambient sound', '5 harfli kod': '5-letter code', 'Topluluk haritaları': 'Community maps', 'Nöbetçi': 'Sentry', 'Miğferli': 'Helmet', 'Tulum': 'Coverall', 'Beyaz yelek': 'White vest', 'Gece devriyesi': 'Night patrol', 'Lacivert': 'Navy', 'Kara altın': 'Black gold', 'Ateş': 'Fire',
  // menü
  'Hemen oyna': 'Play now', 'açık bir maça katıl': 'join an open match', 'Oda kur': 'Create room', 'arkadaşlarını çağır': 'invite your friends', 'Botlarla oyna': 'Play with bots', 'Sörf ve sekme': 'Surf & bhop', 'rampalar, taşlar, süre': 'ramps, stones, clock', 'Oda koduyla katıl': 'Join with a room code', 'Katıl': 'Join', 'Envanter': 'Inventory', 'kaplama, görünüm': 'skins, looks', 'Atölye': 'Workshop', 'kendi haritanı yap': 'build your own map', 'Topluluk': 'Community', 'oyuncu haritaları': 'maps by players', 'Yükleniyor…': 'Loading…', 'Ayarlar': 'Settings', 'Açık odalar': 'Open rooms', 'Nasıl oynanır': 'How to play', 'Tam ekran': 'Full screen', 'Tam ekrandan çık': 'Exit full screen', 'Günün görevleri': 'Daily tasks', 'KODU YAZ': 'ENTER CODE', 'Adını yaz': 'Your name', 'Adın': 'Your name', 'Oyun alanı': 'Game view', 'Davet edildin': 'You’re invited', 'Misafir': 'Guest', 'Türkçe': 'Türkçe', 'English': 'English',
  'Oynadıkça seviye atlar, yeni silah kaplamaları açarsın.': 'Play to level up and unlock weapon skins.',
  // lobi
  'Oda hazır': 'Room ready', 'Herkese açık oda': 'Public room', 'Davet linkini kopyala': 'Copy invite link', 'Kodu kopyala': 'Copy code', 'Kazanma': 'Win at', 'Takım': 'Team', 'Botlar': 'Bots', 'Yok': 'None', 'Kolay': 'Easy', 'Orta': 'Medium', 'Zor': 'Hard', 'Çok zor': 'Very hard', 'Efsane': 'Legend', 'Hareket': 'Movement', 'Klasik': 'Classic', 'Bombayı A ya da B bölgesine kurar.': 'Plants the bomb at A or B.', 'Saldıranlara geç': 'Join attackers', 'Savunanlara geç': 'Join defenders', 'Bölgeleri savunur, bombayı çözer.': 'Defends the sites, defuses the bomb.', 'Maçı başlat': 'Start match', 'Oda sahibi maçı başlatınca oyun açılır.': 'The game opens when the host starts the match.', 'Odadan çık': 'Leave room', 'sahip': 'host',
  'Menüdeki listeden herkes katılabilir. Linki de yollayabilirsin.': 'Anyone can join from the menu list. You can send the link too.', 'Linki ya da kodu arkadaşına gönder; açınca doğrudan odaya düşer.': 'Send the link or the code to a friend. Opening it drops them right into the room.', 'Arkadaşın bu sayfayı açıp kodu yazsın. Sayfayı önce onunla paylaşman gerekir.': 'Your friend opens this page and types the code. Share the page with them first.', 'Botlar kapalıyken karşı tarafta da en az bir oyuncu olmalı.': 'With bots off, the other team needs at least one player.', 'Sırayla': 'Rotate', 'Topluluktan': 'Community', 'Günün parkuru': 'Track of the day',
  // oyun içi
  'Oynamak için tıkla': 'Click to play', 'Fare kilitlenir, Esc ile bırakırsın': 'Your mouse locks in, press Esc to release it', 'Zıpla': 'Jump', 'Baştan koş': 'Run again', 'Dünya rekorunu yolla': 'Submit world record', 'Can': 'Health', 'Yelek': 'Vest', 'Menü': 'Menu', 'Skor': 'Score', 'Seslen': 'Call out', 'Ateş': 'Fire', 'Nişan': 'Aim', 'Çömel': 'Crouch', 'Doldur': 'Reload', 'Silah': 'Weapon', 'Bomba': 'Grenade', 'Kullan': 'Use', 'Al': 'Take', 'Satın al': 'Buy', 'Baştan': 'Restart', 'Son halka': 'Last ring', 'Hayalet': 'Ghost', 'Telefonu yan çevirince daha rahat oynarsın': 'Turn your phone sideways, it plays better', 'Kapat': 'Close', 'Tekrar oyna': 'Play again', 'Lobiye dön': 'Back to lobby', 'Mola': 'Paused', 'Oyuna dön': 'Back to game', 'Mikrofonu aç': 'Turn mic on', 'Mikrofonu kapat': 'Turn mic off', 'Takım değiştir': 'Switch team', 'Herkesi lobiye al': 'Bring everyone to the lobby', 'Oyundan çık': 'Quit game', 'Oda kodu': 'Room code', 'Davet linki': 'Invite link', 'Harita': 'Map', 'Mesaj yaz, Enter ile gönder': 'Type a message, Enter to send', 'Odadakiler': 'In this room', 'Odada başka gerçek oyuncu yok': 'No other real players here yet', 'Sesini aç': 'Unmute', 'Sustur': 'Mute', 'Çıkar': 'Kick', 'Emin misin? Tekrar bas': 'Sure? Press again',
  'Hazırlık': 'Get ready', 'YAYIN': 'SIGNAL', 'hedef': 'target', 'isabet': 'hit rate', 'sen': 'you', 'lider': 'leader', 'Bomba': 'Bomb', 'Bomba yerde': 'Bomb dropped', 'Bölge': 'Zone', 'Saldıranlarda': 'Attackers hold it', 'Savunanlarda': 'Defenders hold it', 'Çekişmeli': 'Contested', 'Kullan düğmesini basılı tut': 'Hold the Use button', 'Tur başlamadan alışverişini yap': 'Buy your gear before the round starts', 'Mermi bitti, silah değiştir': 'Out of ammo, switch weapons', 'Bomba çözülüyor': 'Defusing', 'Bomba kuruluyor': 'Planting the bomb', 'Birazdan geri dönüyorsun': 'Back in a moment', 'Sonraki turda oyuna giriyorsun': 'You join next round',
  'Bölge yer değiştirdi': 'The zone moved', 'Yeni bölgeye koş': 'Run to the new spot', 'Bomba kuruldu': 'Bomb planted', 'İkileme': 'Double', 'Üçleme': 'Triple', 'Dörtleme': 'Quadruple', 'Kasırga!': 'Hurricane!', 'Durdurulamıyorsun': 'Unstoppable', 'Durdurulamıyorsun': 'Unstoppable', 'Tek başına takımsın': 'One-man army', 'Tam ekran açılamadı': 'Full screen didn’t open', 'Klavyeden F11 ile deneyebilirsin.': 'Try F11 on your keyboard.', 'Elendin': 'You are out', 'Turun yıldızı sensin': 'You’re the star of the round', 'bombayla turu aldı': 'won the round with the bomb', 'Kazandın!': 'You win!', 'Berabere': 'Draw', 'Süre doldu': 'Time’s up', 'Güzel koşuydu': 'Nice run',
  'Bombayı kur ve koru': 'Plant the bomb and protect it', 'Bölgeleri koru, bombayı çöz': 'Hold the sites, defuse the bomb', 'Bomba sende': 'You have the bomb', 'Savunanlar elendi': 'Defenders eliminated', 'Saldıranlar elendi': 'Attackers eliminated', 'Bomba patladı': 'The bomb exploded', 'Bomba çözüldü': 'Bomb defused', 'Devre arası: takımlar yer değiştirdi': 'Halftime: teams switched sides',
  'Beni takip edin!': 'Follow me!', 'Yardım lazım!': 'Need help!', 'Rakip gördüm!': 'Enemy spotted!', 'Savunmaya dönün!': 'Fall back!', 'Eline sağlık!': 'Nice one!', 'Hareket yap': 'Emote', 'Mesaj yaz': 'Write a message',
  'Sesli sohbet burada yok': 'No voice chat here', 'Arkadaşlarınla kendi sitende açtığın odada çalışır.': 'It works in rooms opened on the game’s own site.', 'Mikrofon açık': 'Mic on', 'Sürekli açık': 'Always on', 'Mikrofon açılamadı': 'Mic didn’t open', 'Tarayıcının mikrofon iznini kontrol et.': 'Check your browser’s mic permission.',
  'Oyuncu': 'Player', 'Eleme': 'Elims', 'Basamak': 'Step', 'Asist': 'Assists', 'Elenme': 'Deaths', 'Gecikme': 'Ping', 'En iyi': 'Best', 'Bitirme': 'Finishes', 'bot': 'bot',
  // satın alma
  'Alışveriş kapandı': 'Shop closed', 'Yeni silahı eleme yaparak kazanırsın': 'Earn your next weapon with an elimination', 'Sadece turun başında satın alabilirsin': 'You can only buy at the start of a round', 'Yan silah': 'Sidearm', 'Yakın mesafe': 'Close range', 'Tüfek': 'Rifle', 'Dürbünlü': 'Scoped', 'Ekipman': 'Gear', 'Ücretsiz': 'Free', 'Sende': 'Owned', 'Hasar': 'Damage', 'Atış hızı': 'Fire rate', 'İsabet': 'Accuracy', 'Menzil': 'Range',
  'Bıçak': 'Knife', 'M1911': 'M1911', 'Desert Eagle': 'Desert Eagle', 'Uzi': 'Uzi', 'Pompalı': 'Shotgun', 'VSS': 'VSS', 'AK-47': 'AK-47', 'Mosin': 'Mosin', 'MAC-10': 'MAC-10', 'M4A1': 'M4A1', 'RPK': 'RPK', 'Lee-Enfield': 'Lee-Enfield', 'Sis': 'Smoke', 'Flaş': 'Flashbang', 'El bombası': 'Grenade', 'Molotof': 'Molotov',
  'Yakın mesafe. Arkadan iki kat etkili.': 'Close range. Twice as strong from behind.', 'Herkesin başlangıç silahı.': 'Everyone starts with this.', 'Yavaş ama ağır yan silah.': 'Slow but heavy sidearm.', 'Koşarken bile isabetli, yakın mesafe.': 'Accurate even on the run, close range.', 'Dar koridorların hâkimi.': 'Rules the narrow alleys.', 'Tekli atış, dürbünlü, orta-uzun menzil.': 'Single shot, scoped, mid to long range.', 'Dengeli otomatik. Kısa seriler hâlinde sık.': 'Balanced automatic. Fire in short bursts.', 'Tek atış yeter. Dürbünsüz isabet etmez.': 'One shot is enough. Won’t hit unscoped.', 'Otomatik yan silah. Kısa mesafede acımasız.': 'Automatic sidearm. Ruthless up close.', 'Üçlü seri atar. İsabetli ve ucuz.': 'Three-round burst. Accurate and cheap.', '75 mermilik ağır makineli. Yavaşlatır, susmaz.': '75-round heavy machine gun. Slows you down, keeps firing.', 'Hafif dürbünlü. Kafaya tek, gövdeye iki atış.': 'Light scoped rifle. One to the head, two to the body.', 'Görüşü 13 saniye kapatır.': 'Blocks sight for 13 seconds.', 'Bakan herkesi kısa süre kör eder.': 'Briefly blinds anyone looking.', 'Patlar, yakındaki herkese hasar verir.': 'Explodes and hurts everyone nearby.', 'Yeri ateşe verir. Sis söndürür.': 'Sets the ground on fire. Smoke puts it out.', 'Alınan hasarı yaklaşık %40 azaltır.': 'Cuts damage taken by about 40%.',
  // modlar
  'Bomba modu': 'Bomb Defusal', 'Takım savaşı': 'Team Deathmatch', 'Bölge kontrolü': 'Zone Control', 'Tek başına': 'Deathmatch', 'Silah yarışı': 'Arms Race', 'Nişan talimi': 'Aim Training', 'Sörf': 'Surf', 'Bunny hop': 'Bunny Hop', 'Bombayı kur ya da çöz. Elenen, turu bekler.': 'Plant or defuse the bomb. Once you’re out, you wait for the next round.', 'İki takım çatışır, elenen hemen döner.': 'Two teams fight, you respawn right away.', 'Yer değiştiren bölgeyi takımca elinde tut.': 'Hold the moving zone as a team.', 'Dost yok. 20 elemeye ilk ulaşan kazanır.': 'No friends. First to 20 wins.', 'Her eleme yeni silah verir. Son silah bıçak.': 'Every elimination gives a new weapon. The last one is the knife.', 'Rampaların yan yüzünden kay, havada süzül, en iyi süreyi yap.': 'Slide along the ramps, glide through the air, set the best time.', 'Boşluğu basılı tut, yere değdiğin an zıpla. Suya düşmeden bitir.': 'Hold Space and jump the moment you land. Finish without falling in.', '60 saniyede kaç hedef vurabilirsin?': 'How many targets can you hit in 60 seconds?',
  // haritalar
  'Liman': 'Harbor', 'Güneşli liman kasabası': 'A sunny harbor town', 'Depo': 'Depot', 'Depo’ya': 'Depot', 'Fener': 'Lighthouse', 'Fener’e': 'Lighthouse', 'Değirmen': 'Windmill', 'Gün batımında tepe köyü': 'A hill village at sunset', 'Zeytinlik': 'Olive Grove', 'Zeytinlik’e': 'Olive Grove', 'Ambar': 'Granary', 'Ambar’a': 'Granary', 'Tersane': 'Shipyard', 'Yağmur altında tersane': 'A shipyard in the rain', 'Vinç': 'Crane', 'Vinç’e': 'Crane', 'Kızak': 'Slipway', 'Kızak’a': 'Slipway', 'Batı': 'West', 'Batı’ya': 'West', 'Doğu': 'East', 'Doğu’ya': 'East', 'Özel harita': 'Custom map', 'Meltem': 'Sea Breeze', 'Yakamoz': 'Moonglow', 'Karayel': 'Northwester', 'Kasırga': 'Hurricane', 'Sığ Su': 'Shallows', 'Dalgakıran': 'Breakwater', 'Kayalık': 'Crags', 'Fırtına Taşları': 'Storm Stones',
  // botlar
  'Kaptan': 'Captain', 'Tayfa': 'Deckhand', 'Miço': 'Cabin Boy', 'Reis': 'Skipper', 'Dümenci': 'Helmsman', 'Yelken': 'Sail', 'Çapa': 'Anchor', 'Pusula': 'Compass', 'Halat': 'Rope', 'Olta': 'Fishhook', 'Kürek': 'Oar', 'Mendirek': 'Jetty', 'Dalga': 'Wave', 'Kerteriz': 'Bearing', 'Usturmaça': 'Fender',
  // ayarlar
  'Kontrol': 'Controls', 'Fare hassasiyeti': 'Mouse sensitivity', 'Nişan alırken hassasiyet': 'Sensitivity while aiming', 'Dokunma ve oyun kolu': 'Touch and gamepad', 'Kolay süzülme: havada baktığın yöne kay': 'Easy glide: drift where you look in the air', 'Bastığım tuşları göster': 'Show the keys I press', 'Rampada kamerayı eğ': 'Tilt the camera on ramps', 'Tuşlar': 'Keys', 'Tuşları sıfırla': 'Reset keys', 'Görüntü': 'Video', 'Grafik': 'Graphics', 'Düşük (en akıcı)': 'Low (smoothest)', 'Yüksek': 'High', 'Çok yüksek (güçlü bilgisayar)': 'Very high (strong PC)', 'Görüş açısı': 'Field of view', 'Hasar sayılarını göster': 'Show damage numbers', 'Kare hızı ve gecikme': 'Frame rate and ping', 'Nişangâh': 'Crosshair', 'Uzunluk': 'Length', 'Kalınlık': 'Thickness', 'Boşluk': 'Gap', 'Renk': 'Color', 'Ortada nokta': 'Center dot', 'Ses': 'Sound', 'Oyun sesi': 'Game volume', 'Arkadaş sesi': 'Voice volume', 'Menü müziği': 'Menu music', 'Spiker': 'Announcer', 'Mikrofon sürekli açık kalsın': 'Keep the mic always on', 'Tamam': 'Done', 'Dil': 'Language', 'Tuşa bas': 'Press a key',
  'İleri': 'Forward', 'Geri': 'Back', 'Sola': 'Left', 'Sağa': 'Right', 'Sessiz yürü': 'Walk quietly', 'Kur / kes': 'Plant / cut', 'Yerden al': 'Pick up', 'Bomba seç': 'Pick grenade', 'Önceki silah': 'Last weapon', 'Silahı bırak': 'Drop weapon', 'Bas konuş': 'Push to talk', 'Dans': 'Dance', 'Silaha bak': 'Inspect weapon', 'Takıma seslen': 'Call out to team',
  // nasıl oynanır
  'Bomba modu:': 'Bomb Defusal:', 'Saldıranlar bombayı A ya da B bölgesine kurup 35 saniye korur. Savunanlar engeller ya da bombayı çözer. Karşı takımı elemek de turu kazandırır. Her tur kazandığın parayla silah alırsın.': 'Attackers plant the bomb at A or B and protect it for 35 seconds. Defenders stop them or defuse it. Eliminating the other team also wins the round. Spend the money you earn on weapons each round.', 'Takım savaşı:': 'Team Deathmatch:', '40 elemeye ilk ulaşan takım kazanır.': 'First team to 40 eliminations wins.', 'Bölge kontrolü:': 'Zone Control:', 'Bölgenin içinde tek başına kalan takım puan toplar.': 'The team alone inside the zone scores points.', 'Tek başına:': 'Deathmatch:', '20 eleme yapan kazanır.': 'First to 20 wins.', 'Silah yarışı:': 'Arms Race:', 'Her eleme yeni silah verir.': 'Every elimination gives a new weapon.', 'Nişan talimi:': 'Aim Training:', '60 saniyelik nişan çalışması.': '60 seconds of target practice.', 'Sörf:': 'Surf:', 'Rampanın yan yüzüne in, baktığın yöne süzül, hızını koru.': 'Land on the side of the ramp, glide where you look, keep your speed.', 'Bunny hop:': 'Bunny Hop:', 'Boşluğu basılı tut, yere değdiğin an sekersin. İkisinde de herkes aynı anda koşar, en iyi süre kazanır.': 'Hold Space and you hop the instant you land. In both, everyone runs at once and the best time wins.', 'Yürü': 'Move', 'Fare': 'Mouse', 'Bak, sol tık ateş': 'Look, left click fires', 'Sağ tık': 'Right click', 'Nişan al': 'Aim', 'Boşluk tuşu': 'Space', '1 2 3 / tekerlek': '1 2 3 / wheel', 'Silah seç': 'Pick weapon', 'Sis, flaş, el bombası, molotof': 'Smoke, flash, grenade, molotov', 'Bombayı kur ya da çöz': 'Plant or defuse the bomb', 'Skor tablosu': 'Scoreboard', 'Sohbet': 'Chat', 'Takıma seslen, botlar uyar': 'Call out, bots obey', 'Silahı al / bırak': 'Take / drop weapon', 'Telefonda sol taraf yürütür, sağ taraf baktırır. Oyun kolu da takabilirsin. Oda sahibi çıkarsa oda sıradaki oyuncuya devredilir.': 'On a phone, the left side moves and the right side looks. Gamepads work too. If the host leaves, the room passes to the next player.', 'Anladım': 'Got it',
  // oda
  'Oda devrediliyor': 'Handing over the room', 'Oda sahibinin bağlantısı koptu. Maç kaldığı yerden sürecek, sekmeyi kapatma.': 'The host lost connection. The match will pick up where it left off, keep this tab open.', 'Beklemeden çık': 'Leave now', 'Açık oda kur': 'Create open room', 'Yenile': 'Refresh', 'Açık odalarda tanımadığın kişiler olabilir. Kişisel bilgini paylaşma; rahatsız edeni mola ekranından susturabilirsin.': 'Open rooms can have strangers in them. Don’t share personal info. You can mute anyone from the pause screen.', 'Oda açılıyor…': 'Opening the room…', 'Açık oda kuruluyor…': 'Opening a public room…', 'Odaya bağlanılıyor…': 'Connecting to the room…', 'Açık odalar aranıyor…': 'Looking for open rooms…', 'Aranıyor…': 'Searching…', 'Yeni açık oda kuruldu': 'New open room created', 'Birileri gelene kadar botlarla oyna': 'Play with bots until someone joins', 'Şu an açık oda yok. İlkini sen kur, botlar yer tutsun.': 'No open rooms right now. Create the first one, bots will hold the seats.', 'Eşleştirme sunucusuna ulaşılamadı.': 'Can’t reach the matchmaking server.', 'Bağlantı koptu.': 'Connection lost.', 'Oda sahibi ayrıldı ve oda devredilemedi.': 'The host left and the room couldn’t be handed over.', 'Oda yanıt vermedi, tekrar dene.': 'The room didn’t answer, try again.', 'Oda kodu 5 karakter olmalı.': 'Room codes have 5 characters.', 'Henüz haritan yok': 'No map yet', 'Menüden Atölye’yi aç, bir harita çiz.': 'Open the Workshop from the menu and draw one.',
  'Bu oda kodu kullanımda, tekrar dene.': 'This room code is taken, try again.', 'Bu kodla açık bir oda bulunamadı.': 'No open room with this code.', 'Bu tarayıcı çevrimiçi oyunu desteklemiyor.': 'This browser doesn’t support online play.', 'Eşleştirme sunucusuna ulaşılamadı. İnternetini kontrol et.': 'Can’t reach the matchmaking server. Check your internet.', 'Eşleştirme sunucusu yanıt vermiyor, birazdan tekrar dene.': 'The matchmaking server isn’t answering, try again soon.', 'Bağlantı koptu, tekrar dene.': 'Connection lost, try again.', 'Bağlantı kütüphanesi yüklenemedi.': 'The connection library didn’t load.', 'Bağlantı kurulamadı. Kodu kontrol et; iki taraftan biri başka bir ağ (ör. Wi-Fi) denesin.': 'Couldn’t connect. Check the code, or have one of you try another network (like Wi-Fi).', 'Bağlantı kurulamadı, tekrar dene.': 'Couldn’t connect, try again.', 'Bu görünümde çevrimiçi oda açılamıyor.': 'Online rooms don’t work in this view.', 'Odaya bağlanılamadı, tekrar dene.': 'Couldn’t join the room, try again.', 'Bu görünümde çevrimiçi oda açılamıyor. Botlarla oynayabilir ya da oyunu kendi sitende açabilirsin.': 'Online rooms don’t work in this view. Play with bots, or open the game on its own site.', 'Oda sahibi seni odadan çıkardı.': 'The host removed you from the room.', 'Oyun sürümleri farklı. İki taraf da sayfayı yenilesin.': 'Different game versions. Both of you, refresh the page.', 'Oda dolu (10 oyuncu).': 'Room full (10 players).', 'Bu parkur okunamadı.': 'This track couldn’t be read.', 'Bu cihazda 3D grafik açılamadı. Güncel bir Chrome, Edge veya Safari ile dene.': '3D graphics didn’t start on this device. Try an up-to-date Chrome, Edge or Safari.', '3D kütüphanesi yüklenemedi. İnternetini kontrol edip sayfayı yenile.': 'The 3D library didn’t load. Check your internet and refresh.', 'Alabora odama gel!': 'Join my Alabora room!', 'Kopyalandı': 'Copied',
  // görevler
  '15 rakip ele': 'Eliminate 15 rivals', '5 kafa vuruşu yap': 'Land 5 headshots', '5 tur kazan': 'Win 5 rounds', 'Bombayı 2 kez kur': 'Plant the bomb twice', 'Bir bombayı çöz': 'Defuse one bomb', '2 maç bitir': 'Finish 2 matches', 'Bıçakla birini ele': 'Eliminate someone with the knife', 'Bombayla 2 rakip ele': 'Eliminate 2 with grenades', 'Dürbünlü silahla 5 eleme': 'Get 5 scoped eliminations', 'Gerçek bir oyuncuyla maç bitir': 'Finish a match with a real player', 'Nişan taliminde 20 hedef vur': 'Hit 20 targets in Aim Training', '4 kişilik seri yap': 'Get a streak of 4', '3 parkur bitir': 'Finish 3 tracks', 'Parkurda kendi rekorunu kır': 'Beat your own track record', 'tamam': 'done', 'Böyle devam!': 'Keep it up!',
  // Dolap
  'Diğer takım': 'Other team', 'Bütün silahlara uygula': 'Apply to all weapons', 'Bütün silahlarına uygulandı': 'Applied to all your weapons', 'Silahlar': 'Weapons', 'Şapka': 'Hat', 'Kıyafet': 'Outfit', 'Eleme efekti': 'Elim effect', 'Düz renk': 'Solid', 'Desenli': 'Patterns', 'Gelenekten': 'Traditional', 'Doğadan': 'Nature', 'Işıltılı': 'Shiny', 'Hareketli': 'Animated', 'Kullanımda': 'In use',
  'Emaye': 'Enamel', 'Zeytin': 'Olive', 'Mercan': 'Coral', 'Lacivert': 'Navy', 'Çini': 'Iznik Tile', 'Bakır': 'Copper', 'Lavanta': 'Lavender', 'Kömür': 'Charcoal', 'Altın': 'Gold', 'Fıstık': 'Pistachio', 'Gül kurusu': 'Dusty Rose', 'Puantiye': 'Polka Dot', 'Limon': 'Lemon', 'Tayfa çizgisi': 'Sailor Stripe', 'Kilim': 'Kilim', 'Karpuz': 'Watermelon', 'Papatya': 'Daisy', 'Balık pulu': 'Fish Scale', 'Dama': 'Checkers', 'Makilik': 'Scrubland', 'Nazar': 'Evil Eye', 'Ebru: Deniz': 'Marbled: Sea', 'Petek': 'Honeycomb', 'Mozaik': 'Mosaic', 'Lale': 'Tulip', 'Ebru: Kor': 'Marbled: Fire', 'Eş yükselti': 'Contour', 'Zeytin dalı': 'Olive Branch', 'Sardalya': 'Sardine', 'Gece göğü': 'Night Sky', 'Mermer': 'Marble', 'Akide şekeri': 'Hard Candy', 'Yelkenliler': 'Sailboats', 'Telkâri': 'Filigree', 'Buzul': 'Glacier', 'Lav': 'Lava', 'Kutup ışığı': 'Aurora', 'Devre': 'Circuit', 'Sedef': 'Mother of Pearl', 'Prizma': 'Prism', 'Şimşekli': 'Lightning', 'Zümrüt': 'Emerald',
  'Kasket': 'Flat Cap', 'Balıkçı beresi': 'Fisherman Beanie', 'Hasır şapka': 'Straw Hat', 'Kulaklık': 'Headphones', 'Kaptan şapkası': 'Captain’s Hat', 'Defne tacı': 'Laurel Crown', 'Fener külahı': 'Lighthouse Hat', 'Kova şapka': 'Bucket Hat', 'Yuvarlak gözlük': 'Round Glasses', 'Baret': 'Hard Hat', 'Şnorkel': 'Snorkel', 'Simit': 'Simit', 'Kulaklı kalpak': 'Ear-flap Hat', 'Çay bardağı': 'Tea Glass', 'Yengeç': 'Crab', 'Minik şemsiye': 'Tiny Umbrella', 'Üç köşe': 'Tricorne', 'Ahtapot': 'Octopus', 'Yelkenli': 'Sailboat', 'Tekir kedi': 'Tabby Cat', 'Kristal taç': 'Crystal Crown', 'Hale': 'Halo',
  'Rüzgârlık': 'Windbreaker', 'Balıkçı tulumu': 'Fisherman Bibs', 'Can yeleği': 'Life Vest', 'Fırıncı': 'Baker', 'Tamirci': 'Mechanic', 'Kâşif': 'Explorer', 'Yağmurluk': 'Raincoat', 'Dalgıç': 'Diver', 'Pelerin': 'Cape', 'Kurdele': 'Ribbon', 'Konfeti': 'Confetti', 'Yaprak': 'Leaves', 'Martı tüyü': 'Gull Feather', 'Baloncuk': 'Bubbles', 'Kıvılcım': 'Sparks', 'Yıldız tozu': 'Stardust', 'Selam': 'Wave Hello', 'Alkış': 'Clap', 'Çay molası': 'Tea Break', 'Otur dinlen': 'Sit and Rest', 'Zafer': 'Victory',
  // haritalar ekranı, topluluk
  'Haritalar': 'Maps', 'Sörf': 'Surf', 'Sekme': 'Bhop', 'Benim': 'Mine', 'Haritanı herkes oynasın': 'Let everyone play your map', 'Atölye’de yap, kendin bitir, yayımla. Otomatik denetim geçerse birkaç dakikada bu listeye düşer. Yayımlamak için ücretsiz GitHub hesabı gerekir, oynamak için gerekmez.': 'Build it in the Workshop, finish it yourself, publish. If it passes the automatic check, it lands here in minutes. Publishing needs a free GitHub account, playing doesn’t.', 'Parkur yap': 'Build a track', 'Arena yap': 'Build an arena', 'Aç': 'Open', 'Hepsi': 'All', 'Arena': 'Arena', 'En yeni': 'Newest', 'En beğenilen': 'Most liked', 'Harita kodu ya da link yapıştır': 'Paste a map code or link', 'Harita kodu': 'Map code', 'Seç': 'Select', 'Oyna': 'Play', 'Linki kopyala': 'Copy link', 'Beğen': 'Like', 'Bildir': 'Report', 'Düzenle': 'Edit', 'Sil': 'Delete', 'Silinsin mi?': 'Delete it?', 'Her gün yenisi gelir': 'A new one every day', 'Arkadaşın Topluluk ekranına yapıştırsın.': 'Your friend pastes it on the Community screen.', 'Linki açan doğrudan bu parkura gelir.': 'Opening the link leads straight to this track.', 'Kaydettiğin parkur yok. Atölye’de birkaç rampa ekle, bot her parçayı uçuş yoluna kendisi yerleştirir.': 'No saved tracks yet. Add a few ramps in the Workshop, the bot places each piece on the flight path for you.', 'Topluluk listesine şu an ulaşılamıyor. Birazdan yeniden dene.': 'Can’t reach the community list right now. Try again soon.', 'Henüz kimse harita yayımlamadı. İlk harita seninki olabilir.': 'Nobody has published a map yet. Yours could be the first.', 'Bu türde yayımlanmış harita yok.': 'No maps of this kind yet.', 'Liste yükleniyor…': 'Loading the list…', 'Kod okunamadı': 'Couldn’t read the code', 'Tamamını kopyaladığından emin ol.': 'Make sure you copied all of it.', 'Parkur linki bozuk': 'Broken track link', 'Linkin tamamını kopyaladığından emin ol.': 'Make sure you copied the whole link.', 'Yayımlama oyunun sitesinde': 'Publishing works on the game’s site', 'Adsız parkur': 'Untitled track',
  'GitHub sekmesi açıldı': 'GitHub opened in a tab', 'Metin hazır geldi. GitHub’a giriş yap, sayfadaki yeşil': 'The text is already filled in. Sign in to GitHub and press the green', 'düğmesine bas. Denetim birkaç dakika içinde sonucu aynı sayfaya yazar.': 'button. The check posts its result on the same page within minutes.', 'Sekme açılmadıysa aşağıdaki düğmeye bas. Metin kutusu boşsa yapıştır, içerik panoda.': 'No new tab? Use the button below. If the text box is empty, paste: it’s on your clipboard.', 'GitHub sayfasını aç': 'Open the GitHub page',
  // parkur göstergesi
  'Nasıl süzülünür': 'How to surf', 'Nasıl sekilir': 'How to bhop', 'Sol tarafı ileri sürükle, iskeleden aşağı koş.': 'Drag forward on the left side and run off the pier.', 'Çatının tepesine değil, yan yüzüne in.': 'Land on the side of the ramp, not the top.', 'Baktığın yöne süzülürsün. Rampa boyunca bak: yukarı kaymak için biraz çatıya, inmek için dışarı bak.': 'You drift where you look. Look along the ramp: a bit into it to climb, away from it to drop.', 'İleri sürükle, her değişte kendiliğinden sekersin.': 'Drag forward, you hop by yourself on every landing.', 'Sonraki taşa bak, havada o yöne kayarsın.': 'Look at the next stone, you drift that way in the air.', 'Fazla hızlıysan geri çek, havada yavaşlarsın.': 'Too fast? Pull back to slow down in the air.', 'Çizgili tahtalar çöker, üstünde bekleme. Turkuaz taş seni yukarı fırlatır.': 'Striped planks sink, don’t wait on them. Turquoise stones launch you.', 'Henüz bitirmedin': 'Not finished yet', 'yeni derece': 'new best', 'bitirdi': 'finished', 'Dünya rekoru!': 'World record!', 'İlk bitirişin!': 'First finish!', 'Rekorun': 'Your best', 'Dünya rekoru': 'World record', 'Kılavuz': 'Guide', 'Kapalı': 'Off', 'Kendi rekorun': 'Your best', 'Bitiş': 'Finish', 'Halka': 'Ring',
  // Atölye
  'Sörf ya da sekme parkuru': 'Surf or bhop track', 'Parça ekle, 3D gör, kendin koş, yayımla.': 'Add pieces, see it in 3D, run it, publish it.', 'Arena haritası': 'Arena map', 'Kuşbakışı çiz, botlarla dene, oda kur.': 'Draw from above, test with bots, open a room.', 'Vazgeç': 'Cancel', 'Parkur Atölyesi': 'Track Workshop', 'Parkurun adı': 'Track name', 'Harita adı': 'Map name', 'Hava': 'Weather', 'Gün batımı': 'Sunset', 'Gece': 'Night', 'Fırtına': 'Storm', 'Öğlen': 'Midday', 'Parça ekle': 'Add a piece', 'Parçayı sil': 'Delete piece', 'Dene': 'Try it', 'Yayımla': 'Publish', 'Çık': 'Exit', 'Rastgele': 'Random', 'Geri al': 'Undo', 'Boşalt': 'Clear', 'Kaydet': 'Save', 'Toplulukta yayımla': 'Publish to community', 'Harita kodunu kopyala': 'Copy map code', 'Yükle': 'Load', 'Menüye dön': 'Back to menu', 'Sağı sola aynala': 'Mirror left to right', 'Botlarla dene': 'Test with bots', 'Bu haritayla oda kur': 'Open a room with this map', 'Kod yapıştır': 'Paste code', 'Harita çizim alanı': 'Map drawing area', 'Önceki parça': 'Previous piece', 'Sonraki parça': 'Next piece',
  'Başlangıç': 'Start', 'Rampa': 'Ramp', 'Taş': 'Stone', 'Platform': 'Platform', 'Kontrol halkası': 'Checkpoint ring', 'Rüzgâr halkası': 'Wind ring', 'Yaylı taş': 'Spring stone', 'Duvar': 'Wall', 'Yana': 'Sideways', 'Yükseklik': 'Height', 'Dönüş': 'Turn', 'En': 'Width', 'Boy': 'Length', 'Boyut': 'Size', 'Basınca çöksün': 'Sinks when stepped on', 'Kıvrım': 'Curve', 'İniş': 'Drop', 'Yüz': 'Sides', 'Halka boyu': 'Ring size', 'Rüzgâr gücü': 'Wind power', 'Fırlatma gücü': 'Launch power', 'İki yüzlü': 'Both sides', 'Yalnız sol yüz': 'Left side only', 'Yalnız sağ yüz': 'Right side only', 'Benim rüzgârım': 'My wind', 'Benim taşlarım': 'My stones', 'Parkur bozuk görünüyor, geri al.': 'The track looks broken, undo.', 'Bir parkurda en çok 160 parça olur.': 'A track can have up to 160 pieces.', 'Başlangıç silinemez.': 'You can’t delete the start.', 'Bitiş silinemez.': 'You can’t delete the finish.', 'Kaydedildi. Parkurlar ekranında “Benim” bölümünde.': 'Saved. Find it under “Mine” on the Maps screen.', 'Yayımlamak için önce kendin bitir. “Dene”ye bas, bitişe ulaş, sonra buraya dön.': 'Finish it yourself before publishing. Press “Try it”, reach the finish, then come back here.', 'Önce ana menüde adını yaz, haritan o adla görünsün.': 'Type your name in the main menu first, your map will show it.', 'Parkur kodu kopyalandı.': 'Track code copied.', 'Link kopyalandı. Açan doğrudan parkuruna gelir.': 'Link copied. It opens straight to your track.', 'Olmadı, bir daha dene.': 'That didn’t work, try again.',
  'Zemin': 'Floor', 'Bina': 'Building', 'Deniz': 'Sea', 'Korkuluk': 'Railing', 'Teras': 'Terrace', 'Merdiven →': 'Stairs →', 'Merdiven ←': 'Stairs ←', 'Merdiven ↑': 'Stairs ↑', 'Merdiven ↓': 'Stairs ↓', 'Kemer': 'Arch', 'Kasa': 'Crate', 'Yığın': 'Crate stack', 'Alçak duvar': 'Low wall', 'Kule': 'Tower', '1. hedef': 'Site 1', '2. hedef': 'Site 2', 'Saldıran doğuşu': 'Attacker spawn', 'Savunan doğuşu': 'Defender spawn', 'Benim haritam': 'My map', 'Bu kod okunamadı. Tamamını kopyaladığından emin ol.': 'Couldn’t read this code. Make sure you copied all of it.', 'Harita yüklendi.': 'Map loaded.', 'Yeni harita hazır. Beğenmezsen tekrar bas.': 'New map ready. Press again if you don’t like it.', 'Harita kodu kopyalandı. Arkadaşın “Kod yükle” ile açabilir.': 'Map code copied. Your friend can open it with “Load”.', 'Önce kutuya bir harita kodu yapıştır.': 'Paste a map code in the box first.', 'Harita biçimi bozuk.': 'The map format is broken.', 'En az 5 saldıran doğuş karesi koy.': 'Place at least 5 attacker spawn tiles.', 'En az 5 savunan doğuş karesi koy.': 'Place at least 5 defender spawn tiles.', 'Birinci hedefi (1) koy.': 'Place site 1.', 'İkinci hedefi (2) koy.': 'Place site 2.', 'İki doğuş arasında yol yok.': 'No path between the two spawns.', 'Kum': 'Sand', 'Tuz': 'Salt', 'Çakıl': 'Pebble', 'Yosun': 'Moss', 'Sakız': 'Mastic', 'Kekik': 'Thyme', ' Koyu': ' Cove', ' Burnu': ' Cape', ' Adası': ' Isle', ' Limanı': ' Port', ' Tepesi': ' Hill',
  // denetim
  'Kayıt çok kısa.': 'The recording is too short.', 'Kayıt çok uzun.': 'The recording is too long.', 'Süre ile kayıt uyuşmuyor.': 'The time doesn’t match the recording.', 'Koşu başlangıçtan başlamıyor.': 'The run doesn’t begin at the start.', 'Kayıtta açıklanamayan bir sıçrama var.': 'The recording has an unexplained jump.', 'Kayıtta imkânsız bir hız var.': 'The recording has an impossible speed.', 'Kayıttaki hız bu parkurda kazanılamaz.': 'That speed can’t be reached on this track.', 'Kayıt hızlandırılmış görünüyor.': 'The recording looks sped up.', 'Kayıt engellerin içinden geçiyor.': 'The recording passes through solid pieces.', 'Kayıtta havada asılı kalınmış.': 'The recording hovers in the air.', 'Bütün kontrol halkalarından geçilmemiş.': 'Not every checkpoint ring was passed.', 'Koşu bitişte bitmiyor.': 'The run doesn’t end at the finish.', 'Süre imkânsız derecede kısa.': 'The time is impossibly short.',
};
// Değişken içeren metinler. Sıra önemli: ilk uyan kalıp kullanılır.
var KAL = [
  [/^Seviye (\d+)$/, 'Level $1'], [/^sv\. (\d+)$/, 'lv. $1'], [/^\+ (\d+) bot$/, m => `+ ${m[1]} ${m[1] === '1' ? 'bot' : 'bots'}`], [/^(\d+) tur$/, '$1 rounds'], [/^(\d+)\. tur$/, 'Round $1'], [/^\+(\d+) puan$/, '+$1 XP'], [/^(\d+) maç$/, m => m[1] + (m[1] === '1' ? ' match' : ' matches')], [/^(\d+) galibiyet$/, m => m[1] + (m[1] === '1' ? ' win' : ' wins')], [/^(\d+) eleme$/, m => m[1] + (m[1] === '1' ? ' elim' : ' elims')], [/^(\d+) hedef$/, '$1 targets'], [/^İsabet %(\d+)$/, 'Accuracy $1%'], [/^Hedef (\d+)$/, 'First to $1'], [/^Basamak (\d+\/\d+)$/, 'Step $1'], [/^(\d+\/\d+) açık$/, '$1 unlocked'], [/^(\d+)\/dk$/, '$1/min'], [/^Şarjör (\d+)$/, 'Magazine $1'], [/^Yedek (\d+)$/, 'Spare $1'], [/^Doldurma ([\d.,]+) sn$/, 'Reload $1 s'], [/^(\S+ {2})?Geçen turun seti$/, m => (m[1] || '') + 'Last round’s kit'],
  [/^(\S+) baştan$/, '$1 restart'], [/^(\S+) son halka$/, '$1 last ring'], [/^(\S+) hayalet: (.+)$/, '$1 ghost: $2'], [/^Halka (\d+\/\d+)$/, 'Ring $1'], [/^Hayalet: (.+)$/, m => 'Ghost: ' + dl(m[1])], [/^Rekorun ([\d:.,]+)$/, 'Your best $1'], [/^Dünya ([\d:.,]+) \((.*)\)$/, 'World $1 ($2)'], [/^Sen ([\d:.,]+)$/, 'You $1'], [/^Rekor ([\d:.,]+)$/, 'Record $1'], [/^Yeni rekorun \((.+)\)$/, 'New best ($1)'], [/^Rekorundan (.+)$/, '$1 off your best'], [/^(\d+) kez düştün\. ?(.*)$/, m => `${m[1]} ${m[1] === '1' ? 'fall' : 'falls'}. ${dl(m[2])}`], [/^Hiç düşmeden! ?(.*)$/, m => 'No falls! ' + dl(m[1])], [/^(\S+): baştan koş$/, '$1: run again'], [/^Yapan: (.*)$/, 'By $1'], [/^Beğen · (\d+)$/, 'Like · $1'],
  [/^(\S+) ile iskeleden aşağı koş, sonra elini çek\.$/, 'Run off the pier with $1, then let go.'], [/^Usta işi: havada (\S+) \/ (\S+) basılı tutup fareyi aynı yöne çevir, hızlanırsın\.$/, 'Pro move: hold $1 / $2 in the air and turn the mouse the same way to gain speed.'], [/^(\S+) ve (\S+) basılı kalsın, her değişte sekersin\.$/, 'Keep $1 and $2 held, you hop on every landing.'], [/^Fazla hızlıysan (\S+) ile havada yavaşla\.$/, 'Too fast? Slow down in the air with $1.'],
  [/^(\d) {2}(.+)$/, m => m[1] + '  ' + dl(m[2])], [/^(.+): bombayı kur$/, m => dl(m[1]) + ': plant the beacon'], [/^(.+): bombayı çöz$/, m => dl(m[1]) + ': cut the signal'], [/^(\S+) tuşunu basılı tut$/, 'Hold $1'], [/^(\S+): satın al$/, '$1: buy'], [/^Al: (.+)$/, m => 'Take: ' + dl(m[1])], [/^(\S+): (.+) al$/, m => `${m[1]}: take the ${dl(m[2])}`], [/^Bomba sende: (.+) ya da (.+) götür$/, m => `You have the bomb: take it to ${dl(m[1])} or the ${dl(m[2])}`], [/^Bomba sende\. (.+) ya da (.+) bölgesine kur\.$/, m => `You have the bomb. Plant it at ${dl(m[1])} or the ${dl(m[2])}.`], [/^Bomba kuruldu: (.+)$/, m => 'Bomb planted: ' + dl(m[1])], [/^(\d+) saniye içinde bombayı çöz$/, 'Defuse the bomb within $1 seconds'], [/^(\d+) saniye boyunca koru$/, 'Protect it for $1 seconds'], [/^(.+) gidelim!$/, m => `Let’s go to the ${dl(m[1])}!`], [/^(.*) \(takım\): $/, '$1 (team): '],
  [/^(Dokun|Tıkla): oyuncu değiştir$/, m => (m[1] === 'Dokun' ? 'Tap' : 'Click') + ': switch player'], [/^İzlenen: (.*)$/, m => 'Watching: ' + m[1]], [/^(\S+) tuşunu basılı tutarak konuş$/, 'Hold $1 to talk'], [/^(.+) konuşuyor$/, '$1 is talking'], [/^Turun yıldızı: (.+)$/, 'Star of the round: $1'], [/^(.+) (\d+) canla kaldı$/, '$1 had $2 health left'], [/^Verdiğin hasar (\d+)$/, 'You dealt $1'], [/^Aldığın (\d+)$/, 'You took $1'], [/^(.+) seni eledi$/, '$1 eliminated you'], [/^(.+) turu aldı$/, m => dl(m[1]) + ' won the round'], [/^(.+) kazandı$/, m => dl(m[1]) + ' wins'], [/^(.+) geri döndü$/, '$1 is back'], [/^(.+) odaya katıldı$/, '$1 joined'], [/^(.+) ayrıldı$/, '$1 left'], [/^(.+) odayı devraldı, maç birazdan sürüyor$/, '$1 is the new host, the match resumes soon'], [/^(.+) odayı devraldı$/, '$1 is the new host'], [/^(.+) odası$/, '$1’s room'],
  [/^Görev tamam: (.+)$/, m => 'Task done: ' + dl(m[1])], [/^Dolap’ta açıldı: (.+?)(?: ve (\d+) parça daha)?$/, m => 'New in your locker: ' + m[1].split(', ').map(dl).join(', ') + (m[2] ? ` and ${m[2]} more` : '')], [/^Deniyorsun\. Seviye (\d+) olunca senin\.$/, 'Just trying it on. Yours at level $1.'], [/^Oyunda (\S+) tuşuyla$/, 'Press $1 in game'], [/^Kaydedildi\. Lobide “(.+)” olarak duruyor\.$/, 'Saved. It’s in the lobby as “$1”.'], [/^Bot ([\d:.,]+) ile bitirdi\. (\d+) parça\.$/, 'The bot finished in $1. $2 pieces.'], [/^Bot (\d+)\. parçaya \((.+)\) yetişemedi\. Yaklaştır, alçalt ya da kendin dene\.$/, m => `The bot couldn’t reach piece ${m[1]} (${m[2]}). Move it closer, lower it, or try it yourself.`], [/^(.+) hedefine yol yok\.$/, m => `No path to the ${dl(m[1])} site.`], [/^Topluluk listesi oyunun sitesinde: (.+)\. Oradan kopyaladığın harita kodunu yukarıya yapıştırabilirsin\.$/, 'The community list lives on the game’s site: $1. You can paste a map code from there above.'], [/^(\S+) adresinden yapılıyor\.$/, 'Publish from $1.'], [/^([\d,.]+) m sağ$/, '$1 m right'], [/^([\d,.]+) m sol$/, '$1 m left'], [/^(\d+\/\d+) (.+)$/, m => m[1] + ' ' + dl(m[2])],
];
/** Metni ekrandaki dile çevir. Oyuncu adları ve içinde harf olmayan metinler olduğu gibi kalır. */
function dl(s) {
  if (!EN || s === undefined || s === null) return s; s = String(s); if (s[0] === '%' && /^%\d+$/.test(s)) return s.slice(1) + '%'; if (NAMES.has(s) || !/[A-Za-zÇĞİÖŞÜçğıöşü]{2}|\bm\b/.test(s)) return s; let r = _lm.get(s); if (r !== undefined) return r; r = _tr(s); if (_lm.size > 3000) _lm.clear(); _lm.set(s, r); return r;
}
function _tr(s) {
  const d = SOZ[s]; if (d !== undefined && Object.hasOwn(SOZ, s)) return d; const tm = s.trim(); if (tm !== s && Object.hasOwn(SOZ, tm)) return s.replace(tm, SOZ[tm]);
  for (const [re, to] of KAL) { const m = re.exec(s); if (m) return typeof to === 'function' ? to(m) : s.replace(re, to); }
  if (s.includes(' · ')) return s.split(' · ').map(dl).join(' · '); globalThis.L_MISS?.add(s); return s;
}
/** Sayfadaki sabit metinleri çevir */
function dilUygula(kok) {
  if (!EN) return; document.documentElement.lang = 'en'; const w = document.createTreeWalker(kok, NodeFilter.SHOW_TEXT, { acceptNode: n => /^(SCRIPT|STYLE)$/.test(n.parentNode?.nodeName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT }); for (let n; (n = w.nextNode());) { const t = n.nodeValue, k = t.replace(/\s+/g, ' ').trim(); if (k) { const r = dl(k); if (r !== k) n.nodeValue = t.replace(/^(\s*)[\s\S]*?(\s*)$/, (m, a, b) => (a ? ' ' : '') + r + (b ? ' ' : '')); } }
  for (const e of kok.querySelectorAll('[placeholder],[aria-label]')) for (const a of ['placeholder', 'aria-label']) if (e.hasAttribute(a)) e.setAttribute(a, dl(e.getAttribute(a)));
}

// ───────────────────────── ALABORA · veri ─────────────────────────
// Takımlar: 0 = Lodos (vericiyi kuran), 1 = Poyraz (adayı savunan)
const VER = 4;
const TEAMS = [
  { n: 'Saldıranlar', c: '#e3a83c', c2: '#f3dcae', d: 'Bombayı kur ve koru' },
  { n: 'Savunanlar', c: '#5b9bd8', c2: '#cfe3f5', d: 'Bölgeleri koru, bombayı çöz' },
];

// t: tür (m=kanca, p=yan silah, a=ana) · dmg gövde hasarı · hd kafa çarpanı · rpm · mag/res şarjör/yedek
// sp temel sapma (radyan) · mv hareket sapması · kick geri tepme · z yakınlaştırma · w hız çarpanı · fo menzil düşüşü başlangıcı
const WEAPONS = [
  { id: 0, n: 'Bıçak', t: 'm', cost: 0, dmg: 48, hd: 1.4, rpm: 95, mag: 0, res: 0, rl: 0, sp: 0, mv: 0, kick: 0, z: 1, w: 1.08, fo: 9, range: 2.1, d: 'Yakın mesafe. Arkadan iki kat etkili.' },
  { id: 1, n: 'M1911', t: 'p', cost: 0, dmg: 26, hd: 3, rpm: 370, mag: 14, res: 56, rl: 1.5, sp: .0055, mv: .03, kick: .016, z: 1.2, w: 1.04, fo: 18, d: 'Herkesin başlangıç silahı.' },
  { id: 2, n: 'Desert Eagle', t: 'p', cost: 600, dmg: 53, hd: 2.5, rpm: 165, mag: 7, res: 28, rl: 1.9, sp: .006, mv: .055, kick: .045, z: 1.25, w: 1.02, fo: 26, d: 'Yavaş ama ağır yan silah.' },
  { id: 3, n: 'Uzi', t: 'a', cost: 1200, dmg: 21, hd: 2.4, rpm: 820, mag: 32, res: 128, rl: 2, auto: 1, sp: .013, mv: .018, kick: .0105, z: 1.2, w: 1.0, fo: 14, d: 'Koşarken bile isabetli, yakın mesafe.' },
  { id: 4, n: 'Pompalı', t: 'a', cost: 1300, dmg: 13, hd: 1.5, rpm: 72, mag: 6, res: 24, rl: 2.6, pel: 9, sp: .045, mv: .02, kick: .055, z: 1.1, w: .97, fo: 8, d: 'Dar koridorların hâkimi.' },
  { id: 5, n: 'VSS', t: 'a', cost: 2300, dmg: 45, hd: 2.6, rpm: 250, mag: 15, res: 60, rl: 2.2, sp: .0028, mv: .06, kick: .026, z: 2.2, w: .95, fo: 45, d: 'Tekli atış, dürbünlü, orta-uzun menzil.' },
  { id: 6, n: 'AK-47', t: 'a', cost: 2700, dmg: 32, hd: 3.2, rpm: 600, mag: 30, res: 90, rl: 2.3, auto: 1, sp: .0045, mv: .05, kick: .0145, z: 1.3, w: .95, fo: 34, d: 'Dengeli otomatik. Kısa seriler hâlinde sık.' },
  { id: 7, n: 'Mosin', t: 'a', cost: 4200, dmg: 108, hd: 2, rpm: 44, mag: 5, res: 20, rl: 3, sp: .035, mv: .09, kick: .07, z: 4.2, zsp: .0004, w: .88, fo: 90, d: 'Tek atış yeter. Dürbünsüz isabet etmez.' },
  { id: 8, n: 'MAC-10', t: 'p', cost: 900, dmg: 17, hd: 2.2, rpm: 930, mag: 18, res: 90, rl: 1.7, auto: 1, sp: .014, mv: .028, kick: .013, z: 1.15, w: 1.03, fo: 11, d: 'Otomatik yan silah. Kısa mesafede acımasız.' },
  { id: 9, n: 'M4A1', t: 'a', cost: 2100, dmg: 29, hd: 2.8, rpm: 800, burst: 3, gap: .3, mag: 30, res: 90, rl: 2.2, sp: .0038, mv: .045, kick: .0105, z: 1.5, w: .96, fo: 38, d: 'Üçlü seri atar. İsabetli ve ucuz.' },
  { id: 10, n: 'RPK', t: 'a', cost: 3600, dmg: 29, hd: 2.2, rpm: 690, mag: 75, res: 150, rl: 4.4, auto: 1, sp: .011, mv: .075, kick: .0118, z: 1.2, w: .82, fo: 30, d: '75 mermilik ağır makineli. Yavaşlatır, susmaz.' },
  { id: 11, n: 'Lee-Enfield', t: 'a', cost: 1900, dmg: 78, hd: 2.3, rpm: 62, mag: 10, res: 40, rl: 2.5, sp: .02, mv: .035, kick: .045, z: 3.4, zsp: .0006, w: 1.0, fo: 70, d: 'Hafif dürbünlü. Kafaya tek, gövdeye iki atış.' },
];
const LADDER = [3, 8, 4, 10, 6, 9, 5, 11, 7, 2, 1, 0]; // Silah Yarışı sırası
const W_BORA = 102, W_KOZ = 103, wName = w => w >= 100 ? NADES[w - 100].n : WEAPONS[w]?.n || '';
const NADES = [
  { n: 'Sis', cost: 250, max: 1, fuse: 1.5, c: '#dfe7e6', d: 'Görüşü 13 saniye kapatır.' },
  { n: 'Flaş', cost: 200, max: 2, fuse: 1.45, c: '#fff3b0', d: 'Bakan herkesi kısa süre kör eder.' },
  { n: 'El bombası', cost: 300, max: 1, fuse: 1.7, c: '#9fe3ff', d: 'Patlar, yakındaki herkese hasar verir.' },
  { n: 'Molotof', cost: 350, max: 1, fuse: 1.35, c: '#ff8a4a', d: 'Yeri ateşe verir. Sis söndürür.' },
];
const VEST = { n: 'Yelek', cost: 650, d: 'Alınan hasarı yaklaşık %40 azaltır.' };

const ECON = { start: 900, max: 12000, win: 2600, lose: 1500, streak: 400, kill: 300, plant: 300, cut: 300 };
const TIME = { buy: 10, live: 105, tx: 35, end: 5, over: 12, plant: 3.5, cut: 6, free: 360, respawn: 3 };
// Oyun modları. r: tur tabanlı, ffa: herkes tek
const MODES = {
  gorev: { n: 'Bomba modu', r: 1, d: 'Bombayı kur ya da çöz. Elenen, turu bekler.' },
  serbest: { n: 'Takım savaşı', goal: 40, t: 360, d: 'İki takım çatışır, elenen hemen döner.' },
  goz: { n: 'Bölge kontrolü', goal: 100, t: 420, d: 'Yer değiştiren bölgeyi takımca elinde tut.' },
  tek: { n: 'Tek başına', goal: 20, t: 420, ffa: 1, d: 'Dost yok. 20 elemeye ilk ulaşan kazanır.' },
  yaris: { n: 'Silah yarışı', goal: LADDER.length, t: 480, ffa: 1, d: 'Her eleme yeni silah verir. Son silah bıçak.' },
  sorf: { n: 'Sörf', t: 600, ffa: 1, par: 1, d: 'Rampaların yan yüzünden kay, havada süzül, en iyi süreyi yap.' },
  sekme: { n: 'Bunny hop', t: 600, ffa: 1, par: 1, d: 'Boşluğu basılı tut, yere değdiğin an zıpla. Suya düşmeden bitir.' },
  talim: { n: 'Nişan talimi', t: 60, solo: 1, d: '60 saniyede kaç hedef vurabilirsin?' },
};
const CALLN = 7, callText = i => [`${SITES[0].to} gidelim!`, `${SITES[1].to} gidelim!`, 'Beni takip edin!', 'Yardım lazım!', 'Rakip gördüm!', 'Savunmaya dönün!', 'Eline sağlık!'][i] || '';
const BOT_NAMES = ['Kerem', 'Volkan', 'Murat', 'Deniz', 'Baran', 'Tolga', 'Onur', 'Selim', 'Cem', 'Arda', 'Yiğit', 'Serkan', 'Levent', 'Ozan', 'Barış', 'Koray'];

// Bot seviyeleri: tepki süresi, nişan hatası, dönüş hızı
const DIFF = [
  { n: 'Kolay', react: .75, err: .075, turn: 3.2, hs: .05 },
  { n: 'Normal', react: .42, err: .042, turn: 5.5, hs: .15 },
  { n: 'Zor', react: .24, err: .024, turn: 9, hs: .3 },
  { n: 'Efsane', react: .14, err: .012, turn: 13, hs: .5 },
];

// ───────── Haritalar ─────────  her karakter 2×2 metre
// ~ deniz · # bina · r korkuluk · . zemin · 1 teras (+1.2 m) · > < ^ v merdiven (ok yükselen yön) · c kasa · k terasta kasa
// C yığın · = alçak duvar · a kemer altı · X/x birinci hedef (zemin/teras) · y/Y ikinci hedef (zemin/teras) · T kule · L/P doğuş
const COLS = 36, ROWS = 29, CS = 2, OX = -36, OZ = -29, LVL = 1.2, ARCH = 3;
const MAPS = {
  iskele: {
    n: 'Liman', theme: 'gunbatimi', d: 'Güneşli liman kasabası', sites: [['A', 'A’ya'], ['B', 'B’ye']], tower: 'fener', plank: [[3, 13, 7, 25]], cam: [-1, 8.8], show: [-1, 4.6],
    roofs: [[-20, -19, -10, -7, 4.5]], lines: [[-8, 4, 8, 6, 19], [-6, -16, 6, -14, 15], [-10, 13.4, 8, 17, 21], [11, 3, 15, 3.4, 7], [-24, 9.5, -18.2, 12, 9]], socks: [[-20, 4.7, -19], [31.6, LVL, -4.6], [-9, 5.6, 23], [9.4, 5, 23]],
    rows: [
  '~~~~~~~~~~~~############~~~~~~~~~~~~',
  '~~~~~~~~~~~~#PPPPPPPPPP#~~~~~~~~~~~~',
  '~~###########PPPPPPPPPP###########~~',
  '~~r........................>111TTT#~',
  '~~r...c......####=.####....>111TTT#~',
  '~~r..CC......##......##....1111TTT#~',
  '~~r..CC..c...##......##....1k11111r~',
  '~~r......XX..###....###....11YY111r~',
  '~~r..c...XX..###....###....11YY1k1r~',
  '~~r..........aaa.c..aaa....>111111r~',
  '~~r..CCC.....###....###.c..>111111r~',
  '~~r..........###=..=###....11k1111r~',
  '~~####..###..###....####..#####111#~',
  '~~r....c.....#..c.....##..#####111r~',
  '~~r..........aa.......aa..#####1k1r~',
  '~~r..CC......#....==..##..#####111r~',
  '~~r..CC..=...#........##.c#####111r~',
  '~~r..........##......###..#####^^^r~',
  '~~r...=......##......###..aaaaa...r~',
  '~~####..#######......###..#####...#~',
  '~~r.....#####..=..=...##..####c...r~',
  '~~r..c..aaaaa.........aa..####....r~',
  '~~r.....#####.........##..####....r~',
  '~~r.....#####.........##..####.c..r~',
  '~~r...............................r~',
  '~~r....=......LLLLLLLL......=.....r~',
  '~~############LLLLLLLL############~~',
  '~~~~~~~~~~~~~#LLLLLLLL#~~~~~~~~~~~~~',
  '~~~~~~~~~~~~~##########~~~~~~~~~~~~~',
    ],
    props: [
  ['fountain', -1, 15.5, 0], ['tree', -8.6, 11.6, 0], ['tree', 6.6, 20.6, 0], ['tree', 4.8, 1.2, 0],
  ['stall', -4.4, 5.4, 0], ['stall', 4.6, 7.4, 0], ['stall', -8.6, 17.6, 0],
  ['boat', -24, -1.2, 0], ['barrel', -13.2, -2.2, 0], ['barrel', -12.4, -1.6, 0], ['barrel', -28.8, 9.2, 0],
  ['barrel', 13, 3, 0], ['barrel', 28.9, 9.2, 0], ['barrel', 25.2, 13.4, 0], ['barrel', 11.2, -21.6, 0],
  ['pot', 12.6, -11, 0], ['pot', -11, -5.4, 0], ['pot', 9.4, 11.3, 0], ['pot', 30.6, -2, LVL], ['pot', 20.6, -19.4, LVL],
  ['barrel', 31.2, -17.5, LVL], ['barrel', 31.2, -7.8, LVL], ['stall', 15.5, 21.5, 0], ['stall', -19, 21.4, 0],
    ],
  },
  degirmen: {
    n: 'Değirmen', theme: 'gece', d: 'Gün batımında tepe köyü', sites: [['A', 'A’ya'], ['B', 'B’ye']], tower: 'degirmen', plank: [[28, 3, 34, 12]], cam: [-1, 8.5], show: [-1, 11.4],
    roofs: [[20, -21, 34, -13, 4.6]], lines: [[-9, 14.5, 7, 14.5, 17], [-9, -20, 9, -20, 19], [-24, 3, -20, 3, 7], [-9, -16.5, 8, -16.5, 17]], socks: [[-34, 5.5, -28], [33, 5.5, 26]],
    rows: [
      '####################################',
      '#########....PPPPPPPPPP....#########',
      '###..........PPPPPPPPPP..........###',
      '#....c...........==...........c....#',
      '#........####..........####........#',
      '#..CC....####...c.c....####....CC..#',
      '#..CC....#................#....CC..#',
      '#........a......vvv.......a........#',
      '#...XX...#..c111111111....#...yy...#',
      '#...XX..c#...1k11111k1c...#...yy..c#',
      '#=.......a...111111111....a........#',
      '#....c...#..>111TTT111<...#..c.....#',
      '#........#..>111TTT111<...#......==#',
      '####..####...111TTT111....####..####',
      '####..####c..1k11111k1...c####..####',
      '#........a...111111111....a........#',
      '#..c.....#...111111111....#.....c..#',
      '#.....CC.#......^^^.......#.CC.....#',
      '#.....CC.#.==.........==..#.CC.....#',
      '#=.......#.....c...c......#.......=#',
      '#...######..###.....###..#######...#',
      '#...######..###.....###..#######...#',
      '#...aaaaaa..aaa.....aaa..aaaaaaa...#',
      '#..................................#',
      '#..c...........=...=............c..#',
      '##########...LLLLLLLLL...###########',
      '###########.LLLLLLLLLLL.############',
      '####################################',
      '####################################',
    ],
    props: [
      ['tree', -30, -9, 0], ['tree', -22, -19.4, 0], ['tree', -30.6, 3.4, 0], ['tree', -26, 21.6, 0], ['tree', 26, 21.6, 0], ['tree', 9.4, 11.2, 0], ['tree', -11.4, -17.6, 0], ['tree', -8.8, 2.6, LVL],
      ['barrel', 21.2, -20.4, 0], ['barrel', 22, -20.8, 0], ['barrel', 33.2, -7.4, 0], ['barrel', -33.2, -3.6, 0], ['barrel', 8.6, -12.4, 0], ['barrel', 24.4, 4.2, 0], ['barrel', -13.4, 8.4, 0],
      ['pot', -9.4, -13.6, LVL], ['pot', 7.4, 3.6, LVL], ['pot', 7.4, -12.6, LVL], ['pot', -9.4, 3.6, LVL], ['pot', 13.4, 1.2, 0], ['stall', -5, -19.6, 0], ['stall', 5, 9.2, 0], ['stall', -29.5, 14.5, 0], ['cart', 29, 9.5, 0], ['cart', -20.6, 11.2, 0], ['well', -26.5, -20, 0],
    ],
  },
  tersane: {
    n: 'Tersane', theme: 'firtina', d: 'Yağmur altında tersane', sites: [['A', 'A’ya'], ['B', 'B’ye']], tower: 'vinc', stack: 'konteyner', ship: 1, plank: [[3, 3, 10, 12], [3, 15, 10, 23], [25, 3, 32, 12], [25, 15, 32, 23]], cam: [0, 13], show: [0, 10.6],
    roofs: [[14, -7.4, 30, .6, 5]], lines: [[-12, 11, 12, 11, 25], [-10, -21.5, 10, -21.5, 21]], socks: [[-31.6, 0, -21], [31.6, 0, 17], [-13, 5.4, 21], [13, 5.4, 21]],
    rows: [
      '~~~~~~~~~~~~############~~~~~~~~~~~~',
      '~~~~~~~~~~~~#PPPPPPPPPP#~~~~~~~~~~~~',
      '~~###########PPPPPPPPPP###########~~',
      '~~r..............................r~~',
      '~~r..c........==....==........c..r~~',
      '~~r.....CC.###........###.CC.....r~~',
      '~~r.....CC.###...vv...###.CC...c.r~~',
      '~~r........aa..111111..aa........r~~',
      '~~r...XX...##..1k1111..##...yy...r~~',
      '~~r...XX...##..111111..##...yy...r~~',
      '~~r.c.........>111111<.........c.r~~',
      '~~r......c.##..1####1..##.c......r~~',
      '~~r........##..1####1..##........r~~',
      '~~####..#####..1111k1..#####..####~~',
      '~~####..#####c.111111.c#####..####~~',
      '~~r........aa..111111..aa........r~~',
      '~~r.c......##..1k1111..##......c.r~~',
      '~~r....CC..##..111111..##..CC....r~~',
      '~~r....CC..###...^^...###..CC....r~~',
      '~~r..............................r~~',
      '~~r.==.........==..==.........==.r~~',
      '~~####..######........######..####~~',
      '~~r..............................r~~',
      '~~r..c........c......c........c..r~~',
      '~~###########LLLLLLLLLL###########~~',
      '~~~~~~~~~~~~#LLLLLLLLLL#~~~~~~~~~~~~',
      '~~~~~~~~~~~~############~~~~~~~~~~~~',
      '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
      '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
    ],
    props: [
      ['barrel', -13, -21.6, 0], ['barrel', 13, -21.6, 0], ['barrel', -30.6, -8, 0], ['barrel', 30.6, -8, 0], ['barrel', -8.8, 3.4, 0], ['barrel', 8.8, -13.6, 0], ['barrel', -14.8, 9.6, 0], ['barrel', 14.8, 9.6, 0], ['barrel', 4.6, 18.4, 0], ['barrel', 22, 2, 0],
      ['spool', -26, -3, 0], ['spool', 27, 13.6, 0], ['spool', -17.4, 16.4, 0], ['spool', 17.6, -15.4, 0], ['anchor', -24, 14, 0], ['anchor', 20.4, 16.4, 0], ['boat', 24, 6.4, 0], ['boat', -29, 5.4, 0], ['crane', -29.6, -14.4, 0], ['barrel', 3.4, -9.6, LVL], ['barrel', -3.6, 5.4, LVL],
    ],
  },
};
const MAP_OK = /^[~#r.1><^vckC=aXxYyTLP]{36}$/;
const mapValid = R => Array.isArray(R) && R.length === ROWS && R.every(r => typeof r === 'string' && MAP_OK.test(r));

const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const r2 = v => Math.round(v * 100) / 100;
const r3 = v => Math.round(v * 1000) / 1000;
const TAU = Math.PI * 2;
const wrapA = a => { a = (a + Math.PI) % TAU; return a < 0 ? a + Math.PI : a - Math.PI; };
const rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];
const hash = (a, b = 0, c = 0) => { let h = (a * 374761393 + b * 668265263 + c * 2147483647) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const esc = s => String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const cleanName = s => String(s ?? '').replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u206f]/g, '').trim().slice(0, 14) || 'Misafir';

// ───────────────────────── dünya: çarpışma, ışın, yol bulma ─────────────────────────
const cell = (c, r) => (r < 0 || c < 0 || r >= ROWS || c >= COLS) ? '~' : MAP[r][c];
const cx = c => OX + c * CS, cz = r => OZ + r * CS;
const isWall = ch => ch === '#';
const floorY = ch => '1kYxT'.includes(ch) ? LVL : 0;
const isOpen = ch => !'#~rT'.includes(ch);
let MAPD = MAPS.iskele, MAP = MAPD.rows, SITES = [], SPAWNS = [[], []], PROPS = [], TOWER = null;
const plankAt = (c, r) => !!MAPD.plank?.some(q => c >= q[0] && r >= q[1] && c <= q[2] && r <= q[3]);
const groundMat = (x, y, z) => { for (const b of BOX) if (Math.abs(b.y1 - y) < .06 && x > b.x0 - .3 && x < b.x1 + .3 && z > b.z0 - .3 && z < b.z1 + .3 && b.k !== 'zemin' && b.k !== 'tas') return b.k; return plankAt(Math.floor((x - OX) / CS), Math.floor((z - OZ) / CS)) || (MAPD.ship && y > 1) ? 'tahta' : 'tas'; };

// Bitişik hücreler "ev"lere ayrılır: her evin kendi rengi ve yüksekliği olur
function house(c, r) {
  const a = Math.floor((c + (Math.floor((r + 1) / 5) % 2) * 2) / 5), b = Math.floor((r + 1) / 5);
  return { id: a * 100 + b, h: hash(a, b, 3) > .84 ? 9 : 6, k: hash(a, b, 9) };
}

const BOX = [];
const addBox = (x0, y0, z0, x1, y1, z1, k = 'tas', o = {}) => { const b = { x0, y0, z0, x1, y1, z1, k, ghost: !!o.ghost }; BOX.push(b); return b; };

function buildColliders() {
  BOX.length = 0; addBox(OX, -2, OZ, -OX, 0, -OZ, 'zemin');
  const used = new Set();
  // Aynı türden komşu hücreleri büyük kutulara birleştir
  const merge = (key, make) => {
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      const k = key(c, r); if (k === null || used.has(r * 99 + c)) continue;
      let w = 1; while (c + w < COLS && key(c + w, r) === k && !used.has(r * 99 + c + w)) w++;
      let h = 1; outer: while (r + h < ROWS) { for (let i = 0; i < w; i++) if (key(c + i, r + h) !== k || used.has((r + h) * 99 + c + i)) break outer; h++; }
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) used.add((r + j) * 99 + c + i);
      make(cx(c), cz(r), cx(c + w), cz(r + h), k);
    }
    used.clear();
  };
  merge((c, r) => isWall(cell(c, r)) ? house(c, r).h : null, (x0, z0, x1, z1, h) => addBox(x0, -1, z0, x1, h, z1));
  merge((c, r) => cell(c, r) === 'a' ? house(c, r).h : null, (x0, z0, x1, z1, h) => addBox(x0, ARCH, z0, x1, h, z1));
  merge((c, r) => floorY(cell(c, r)) ? 1 : null, (x0, z0, x1, z1) => addBox(x0, -1, z0, x1, LVL, z1));
  merge((c, r) => cell(c, r) === 'C' ? 1 : null, (x0, z0, x1, z1) => addBox(x0, 0, z0, x1, 2.6, z1, 'tahta'));
  merge((c, r) => cell(c, r) === 'T' ? 1 : null, (x0, z0, x1, z1) => addBox(x0, 0, z0, x1, 4.2, z1));
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const ch = cell(c, r), x = cx(c), z = cz(r);
    if (ch === '>') for (let i = 0; i < 4; i++) addBox(x + i * .5, -1, z, x + i * .5 + .5, .3 * (i + 1), z + CS);
    if (ch === '<') for (let i = 0; i < 4; i++) addBox(x + 1.5 - i * .5, -1, z, x + 2 - i * .5, .3 * (i + 1), z + CS);
    if (ch === '^') for (let i = 0; i < 4; i++) addBox(x, -1, z + 1.5 - i * .5, x + CS, .3 * (i + 1), z + 2 - i * .5);
    if (ch === 'v') for (let i = 0; i < 4; i++) addBox(x, -1, z + i * .5, x + CS, .3 * (i + 1), z + i * .5 + .5);
    if (ch === '~') addBox(x, 0, z, x + CS, 9, z + CS, 'demir', { ghost: true });
    if (ch === 'c') addBox(x + .2, 0, z + .2, x + 1.8, 1.2, z + 1.8, 'tahta');
    if (ch === 'k') addBox(x + .2, LVL, z + .2, x + 1.8, LVL + 1.2, z + 1.8, 'tahta');
    if (ch === '=') addBox(x, 0, z + .7, x + CS, 1.05, z + 1.3);
    if (ch === 'r') {
      let any = 0; for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const n = cell(c + dx, r + dz); if (!isOpen(n)) continue; any = 1; const h = floorY(n) + 1;
        if (dx) { const px = dx > 0 ? x + 1.7 : x + .1; addBox(px, 0, z, px + .2, h, z + CS, 'demir'); } else { const pz = dz > 0 ? z + 1.7 : z + .1; addBox(x, 0, pz, x + CS, h, pz + .2, 'demir'); }
      }
      addBox(x + (any && isOpen(cell(c - 1, r)) ? .12 : 0), 0, z, x + CS - (any && isOpen(cell(c + 1, r)) ? .12 : 0), 9, z + CS, 'demir', { ghost: true });
    }
  }
  // sundurmalar: çatı ve direkler
  for (const [x0, z0, x1, z1, y] of MAPD.roofs || []) { addBox(x0 - .2, y, z0 - .2, x1, y + .18, z1 + .2, 'demir'); for (const [px, pz] of roofPosts(x0, z0, x1, z1)) addBox(px - .15, 0, pz - .15, px + .15, y, pz + .15, 'demir'); }
  for (const s of SITES) addBox(s.x - .28, s.y, s.z - .28, s.x + .28, s.y + 3.4, s.z + .28, 'demir');
  const dim = { fountain: [1.3, .75, 1.3, 'tas'], tree: [.22, 3.2, .22, 'tahta'], stall: [1.2, 1, .55, 'tahta'], boat: [1, 1.35, 2.6, 'tahta'], barrel: [.34, 1, .34, 'tahta'], pot: [.36, .75, .36, 'tas'], cart: [1.1, 1.1, .7, 'tahta'], well: [.85, .95, .85, 'tas'], spool: [.75, 1.3, .55, 'tahta'], anchor: [.8, 1.5, .25, 'demir'], crane: [.6, 6, .6, 'demir'] };
  PROPS = PROPS.filter(([t, x, z, y]) => !hitBox(x, y + .06, z, Math.min(dim[t][0], dim[t][2]) * .7, .4));
  for (const [t, x, z, y] of PROPS) { const d = dim[t]; addBox(x - d[0], y, z - d[2], x + d[0], y + d[1], z + d[2], d[3]); if (t === 'fountain') addBox(x - .25, y, z - .25, x + .25, y + 2.1, z + .25); }
}
/** Duvara ya da kasaya denk gelmeyen sundurma direkleri */
function roofPosts(x0, z0, x1, z1) { const o = []; for (const z of [z0, (z0 + z1) / 2, z1]) for (const x of x1 - x0 > 11 ? [x0, (x0 + x1) / 2, x1] : [x0, x1]) if (isOpen(cell(Math.floor((x - .3 - OX) / CS), Math.floor((z - .1 - OZ) / CS))) && isOpen(cell(Math.floor((x + .3 - OX) / CS), Math.floor((z + .1 - OZ) / CS))) && !SITES.some(s => Math.hypot(s.x - x, s.z - z) < 1)) o.push([x, z]); return o; }

const RH = { d: 0, b: null, nx: 0, ny: 0, nz: 0 };
/** Dünyaya ışın at. En yakın çarpışmayı RH içinde döndürür. */
function rayWorld(ox, oy, oz, dx, dy, dz, max) {
  let best = max, hb = null, ax = 0, sg = 0;
  const ix = 1 / (dx || 1e-9), iy = 1 / (dy || 1e-9), iz = 1 / (dz || 1e-9);
  for (let i = 0; i < BOX.length; i++) {
    const b = BOX[i]; if (b.ghost) continue;
    let a = (b.x0 - ox) * ix, e = (b.x1 - ox) * ix, t0 = a < e ? a : e, t1 = a < e ? e : a, k = 0;
    a = (b.y0 - oy) * iy; e = (b.y1 - oy) * iy; let lo = a < e ? a : e, hi = a < e ? e : a;
    if (lo > t0) { t0 = lo; k = 1; } if (hi < t1) t1 = hi;
    a = (b.z0 - oz) * iz; e = (b.z1 - oz) * iz; lo = a < e ? a : e; hi = a < e ? e : a;
    if (lo > t0) { t0 = lo; k = 2; } if (hi < t1) t1 = hi;
    if (t1 >= t0 && t0 > 0 && t0 < best) { best = t0; hb = b; ax = k; }
  }
  RH.d = best; RH.b = hb; RH.nx = RH.ny = RH.nz = 0;
  if (hb) { if (ax === 0) RH.nx = dx > 0 ? -1 : 1; else if (ax === 1) RH.ny = dy > 0 ? -1 : 1; else RH.nz = dz > 0 ? -1 : 1; }
  return RH;
}
function clearLine(ax, ay, az, bx, by, bz) {
  const dx = bx - ax, dy = by - ay, dz = bz - az, l = Math.hypot(dx, dy, dz) || 1;
  return !rayWorld(ax, ay, az, dx / l, dy / l, dz / l, l - .05).b;
}

// ───────── oyuncu gövdesi ─────────
const PR = .34, PH = 1.8, PHC = 1.28, EYE = 1.62, EYEC = 1.1, STEP = .42, GRAV = 19, JUMP = 6.95, SPEED = 5.3;
function hitBox(x, y, z, r, h) {
  for (let i = 0; i < BOX.length; i++) { const b = BOX[i]; if (x + r > b.x0 && x - r < b.x1 && z + r > b.z0 && z - r < b.z1 && y + h > b.y0 && y < b.y1 - 1e-4) return b; }
  return null;
}
function axisMove(p, ax, d, h) {
  if (!d) return;
  const nx = ax ? p.x : p.x + d, nz = ax ? p.z + d : p.z;
  let b = hitBox(nx, p.y, nz, PR, h);
  if (!b) { p.x = nx; p.z = nz; return; }
  if (p.ground) for (let i = 0, y = p.y; i < 2 && b; i++) {
    if (b.y1 - p.y > STEP) break;
    y = b.y1; b = hitBox(nx, y, nz, PR, h);
    if (!b) { p.step = (p.step || 0) + y - p.y; p.y = y; p.x = nx; p.z = nz; return; }
  }
  b = hitBox(nx, p.y, nz, PR, h);
  for (let i = 0; i < 4 && b; i++) {
    if (ax) { p.z = d > 0 ? b.z0 - PR - 1e-4 : b.z1 + PR + 1e-4; p.vz = 0; } else { p.x = d > 0 ? b.x0 - PR - 1e-4 : b.x1 + PR + 1e-4; p.vx = 0; }
    b = hitBox(p.x, p.y, p.z, PR, h);
  }
}
/** Gövdeyi hızına göre ilerlet; basamak çıkma, zemine yapışma ve tavan dahil. */
function moveBody(p, dt, h) {
  const n = Math.max(1, Math.ceil(Math.max(Math.abs(p.vx), Math.abs(p.vy), Math.abs(p.vz)) * dt / .25)), s = dt / n;
  for (let i = 0; i < n; i++) {
    const was = p.ground;
    axisMove(p, 0, p.vx * s, h); axisMove(p, 1, p.vz * s, h);
    p.vy -= GRAV * s;
    let ny = p.y + p.vy * s; p.ground = false;
    let b = hitBox(p.x, ny, p.z, PR, h);
    if (b) {
      if (p.vy <= 0) { let top = -9; for (const q of BOX) if (p.x + PR > q.x0 && p.x - PR < q.x1 && p.z + PR > q.z0 && p.z - PR < q.z1 && q.y1 <= p.y + .02 && q.y1 > top) top = q.y1; ny = top > -9 ? top : p.y; p.land = -p.vy; p.ground = true; }
      else ny = p.y;
      p.vy = 0;
    } else if (was && p.vy <= 0) {
      let top = -9; for (const q of BOX) if (p.x + PR > q.x0 && p.x - PR < q.x1 && p.z + PR > q.z0 && p.z - PR < q.z1 && q.y1 <= p.y + .02 && q.y1 > top) top = q.y1;
      if (p.y - top <= STEP) { p.step = (p.step || 0) + top - p.y; ny = top; p.vy = 0; p.ground = true; }
    }
    p.y = ny;
    if (p.y < -6) { p.y = 1; p.vy = 0; }
  }
}
/** Yatay hızı istenen yöne doğru yumuşat. */
function steer(p, wx, wz, dt) {
  const acc = p.ground ? 11 : 1.6, k = 1 - Math.exp(-acc * dt);
  p.vx += (wx - p.vx) * k; p.vz += (wz - p.vz) * k;
}
/** Işının oyuncuya isabeti: {d, zone} — 2 kafa, 1 gövde, 0 bacak */
function rayPlayer(ox, oy, oz, dx, dy, dz, e, max) {
  const cr = e.fl & 1, hy = e.y + (cr ? 1.13 : 1.63);
  let best = max, zone = -1;
  const fwd = cr ? .12 : .04, hx = e.x - Math.sin(e.yaw) * fwd, hz = e.z - Math.cos(e.yaw) * fwd;
  const mx = ox - hx, my = oy - hy, mz = oz - hz, b = mx * dx + my * dy + mz * dz, c = mx * mx + my * my + mz * mz - .24 * .24, D = b * b - c;
  if (D > 0) { const t = -b - Math.sqrt(D); if (t > 0 && t < best) { best = t; zone = 2; } }
  const box = (w, y0, y1, z) => {
    let a = (e.x - w - ox) / (dx || 1e-9), f = (e.x + w - ox) / (dx || 1e-9), t0 = Math.min(a, f), t1 = Math.max(a, f);
    a = (y0 - oy) / (dy || 1e-9); f = (y1 - oy) / (dy || 1e-9); t0 = Math.max(t0, Math.min(a, f)); t1 = Math.min(t1, Math.max(a, f));
    a = (e.z - w - oz) / (dz || 1e-9); f = (e.z + w - oz) / (dz || 1e-9); t0 = Math.max(t0, Math.min(a, f)); t1 = Math.min(t1, Math.max(a, f));
    if (t1 >= t0 && t0 > 0 && t0 < best) { best = t0; zone = z; }
  };
  box(.27, e.y + (cr ? .45 : .8), e.y + (cr ? .98 : 1.46), 1);
  box(.23, e.y, e.y + (cr ? .45 : .8), 0);
  return zone < 0 ? null : { d: best, zone };
}

// ───────── bomba fiziği (her istemcide aynı) ─────────
function stepNade(n, dt) {
  n.vy -= 13 * dt;
  for (const [a, v] of [['x', 'vx'], ['y', 'vy'], ['z', 'vz']]) {
    const o = n[a]; n[a] += n[v] * dt;
    if (hitBox(n.x, n.y - .07, n.z, .07, .14)) { n[a] = o; if (Math.abs(n[v]) > 1.5) n.bounce = 1; n[v] *= -.42; if (a === 'y') { n.vx *= .72; n.vz *= .72; } }
  }
}

// ───────── yol bulma ızgarası (1 m) ─────────
let NAV, _g, _f, _s, _run = 0;
function buildNav() {
  NAV = { x: [], y: [], z: [], adj: [], cell: new Map() };
  const W = COLS * CS, D = ROWS * CS, r = .36;
  for (let j = 0; j < D; j++) for (let i = 0; i < W; i++) {
    const x = OX + i + .5, z = OZ + j + .5, tops = new Set();
    for (const b of BOX) if (!b.ghost && x + r > b.x0 && x - r < b.x1 && z + r > b.z0 && z - r < b.z1) tops.add(b.y1);
    for (const y of tops) if (y > -.5 && y < 2 && !hitBox(x, y, z, r, 1.7)) {
      const id = NAV.x.length; NAV.x.push(x); NAV.y.push(y); NAV.z.push(z); NAV.adj.push([]);
      const k = j * 100 + i; if (!NAV.cell.has(k)) NAV.cell.set(k, []); NAV.cell.get(k).push(id);
    }
  }
  const link = (a, i, j) => (NAV.cell.get(j * 100 + i) || []).find(b => { const d = NAV.y[b] - NAV.y[a]; return d <= .62 && d >= -1.3; });
  for (const [k, ids] of NAV.cell) for (const a of ids) {
    const i = k % 100, j = Math.floor(k / 100), n = {};
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const b = link(a, i + di, j + dj); if (b !== undefined) { NAV.adj[a].push([b, 1]); n[di + ',' + dj] = 1; } }
    for (const [di, dj] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) if (n[di + ',0'] && n['0,' + dj]) { const b = link(a, i + di, j + dj); if (b !== undefined && Math.abs(NAV.y[b] - NAV.y[a]) < .35) NAV.adj[a].push([b, 1.414]); }
  }
  // Duvara yakın düğümler biraz pahalı: botlar köşelere sürtünmesin
  NAV.cost = NAV.adj.map(a => a.length < 8 ? 1.5 : 1);
  // Doğuştan erişilebilen düğümler
  _g = new Float32Array(NAV.x.length); _f = new Int32Array(NAV.x.length); _s = new Int32Array(NAV.x.length); _run = 0;
  const s = navNear(SPAWNS[0][0]?.[0] ?? 0, 0, SPAWNS[0][0]?.[1] ?? 24), seen = new Uint8Array(NAV.x.length), q = [s]; seen[s] = 1;
  while (q.length) { const a = q.pop(); for (const [b] of NAV.adj[a]) if (!seen[b]) { seen[b] = 1; q.push(b); } }
  NAV.ok = []; for (let i = 0; i < seen.length; i++) if (seen[i]) NAV.ok.push(i);
  NAV.reach = seen;
}
function navNear(x, y, z) {
  const i0 = Math.floor(x - OX), j0 = Math.floor(z - OZ); let best = -1, bd = 1e9;
  for (let R = 0; R < 5; R++) {
    for (let j = j0 - R; j <= j0 + R; j++) for (let i = i0 - R; i <= i0 + R; i++) {
      if (Math.max(Math.abs(i - i0), Math.abs(j - j0)) !== R) continue;
      for (const a of NAV.cell.get(j * 100 + i) || []) { if (NAV.reach && !NAV.reach[a]) continue; const d = (NAV.x[a] - x) ** 2 + (NAV.z[a] - z) ** 2 + 4 * (NAV.y[a] - y) ** 2; if (d < bd) { bd = d; best = a; } }
    }
    if (best >= 0 && R > 0) break;
  }
  return best;
}
/** A*: [x,y,z] noktalarından oluşan sadeleştirilmiş yol */
function findPath(ax, ay, az, bx, by, bz) {
  const s = navNear(ax, ay, az), t = navNear(bx, by, bz); if (s < 0 || t < 0) return null;
  _run++; const heap = [[0, s]]; _g[s] = 0; _f[s] = -1; _s[s] = _run; const done = new Set();
  while (heap.length) {
    const top = heap[0], last = heap.pop();
    if (heap.length) { heap[0] = last; let i = 0; for (;;) { let l = i * 2 + 1; if (l >= heap.length) break; if (l + 1 < heap.length && heap[l + 1][0] < heap[l][0]) l++; if (heap[l][0] >= heap[i][0]) break;[heap[l], heap[i]] = [heap[i], heap[l]]; i = l; } }
    const a = top[1]; if (a === t) break; if (done.has(a)) continue; done.add(a);
    for (const [b, w] of NAV.adj[a]) {
      const g = _g[a] + w * NAV.cost[b]; if (_s[b] === _run && g >= _g[b]) continue;
      _s[b] = _run; _g[b] = g; _f[b] = a; heap.push([g + Math.hypot(NAV.x[b] - NAV.x[t], NAV.z[b] - NAV.z[t]), b]);
      let i = heap.length - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break;[heap[p], heap[i]] = [heap[i], heap[p]]; i = p; }
    }
  }
  if (_s[t] !== _run) return null;
  const raw = []; for (let a = t; a >= 0; a = _f[a]) raw.push(a); raw.reverse();
  // Düz gidilebilen ara noktaları at
  const straight = (a, b) => {
    if (Math.abs(NAV.y[a] - NAV.y[b]) > .05) return false;
    const dx = NAV.x[b] - NAV.x[a], dz = NAV.z[b] - NAV.z[a], n = Math.ceil(Math.hypot(dx, dz) * 2);
    for (let i = 1; i < n; i++) { const x = NAV.x[a] + dx * i / n, z = NAV.z[a] + dz * i / n; if (hitBox(x, NAV.y[a] + .01, z, .42, 1.6) || !hitBox(x, NAV.y[a] - .2, z, .1, .1)) return false; }
    return true;
  };
  const out = []; let i = 0;
  while (i < raw.length - 1) { let j = Math.min(raw.length - 1, i + 14); while (j > i + 1 && !straight(raw[i], raw[j])) j--; out.push([NAV.x[raw[j]], NAV.y[raw[j]], NAV.z[raw[j]]]); i = j; }
  return out;
}
const navRandom = () => { const a = pick(NAV.ok); return [NAV.x[a], NAV.y[a], NAV.z[a]]; };
/** (x,z) çevresinde r0–r1 uzaklıkta rastgele erişilebilir nokta */
function navAround(x, z, r0, r1, test) {
  for (let k = 0; k < 60; k++) { const a = pick(NAV.ok), d = Math.hypot(NAV.x[a] - x, NAV.z[a] - z); if (d >= r0 && d <= r1 && (!test || test(NAV.x[a], NAV.y[a], NAV.z[a]))) return [NAV.x[a], NAV.y[a], NAV.z[a]]; }
  const c = NAV.ok.filter(a => { const d = Math.hypot(NAV.x[a] - x, NAV.z[a] - z); return d >= r0 && d <= r1; });
  const a = c.length ? pick(c) : navNear(x, 0, z); return [NAV.x[a], NAV.y[a], NAV.z[a]];
}
const spawnCells = ch => { const o = []; for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (cell(c, r) === ch) o.push([cx(c) + 1, cz(r) + 1]); return o; };
/** Haritayı kur: hedefler, doğuşlar, çarpışma ve yol ağı */
function loadMap(def) {
  MAPD = def; MAP = def.rows;
  const site = (chs, i) => { const c = [...chs].flatMap(spawnCells); if (!c.length) return null; const xs = c.map(p => p[0]), zs = c.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs), up = floorY(cell(Math.floor((xs[0] - OX) / CS), Math.floor((zs[0] - OZ) / CS))), nm = def.sites?.[i] || [['A', 'A’ya'], ['B', 'B’ye']][i]; return { n: nm[0], to: nm[1], l: nm[0][0], x: (x0 + x1) / 2, z: (z0 + z1) / 2, y: up, x0: x0 - 5, x1: x1 + 5, z0: z0 - 3, z1: z1 + 3 }; };
  SITES = [site('Xx', 0), site('Yy', 1)].filter(Boolean); SPAWNS = [spawnCells('L'), spawnCells('P')]; PROPS = def.props || [];
  const t = spawnCells('T'); TOWER = t.length >= 9 ? [t.reduce((a, p) => a + p[0], 0) / t.length, t.reduce((a, p) => a + p[1], 0) / t.length] : null;
  buildColliders(); buildNav();
}
/** Atölye haritalarını denetle; sorun varsa Türkçe açıklama döner */
function checkMap(rows) {
  if (!mapValid(rows)) return 'Harita biçimi bozuk.'; const n = ch => rows.join('').split('').filter(c => ch.includes(c)).length;
  if (n('L') < 5) return 'En az 5 saldıran doğuş karesi koy.'; if (n('P') < 5) return 'En az 5 savunan doğuş karesi koy.'; if (!n('Xx')) return 'Birinci hedefi (1) koy.'; if (!n('Yy')) return 'İkinci hedefi (2) koy.';
  const old = MAPD; let err = ''; loadMap({ n: 'Özel', rows, theme: 'gunbatimi' });
  const a = SPAWNS[0][0], b = SPAWNS[1][0]; if (!findPath(a[0], 0, a[1], b[0], 0, b[1])) err = 'İki doğuş arasında yol yok.'; else for (const s of SITES) { const q = navNear(s.x + 1.4, s.y, s.z); if (q < 0 || Math.hypot(NAV.x[q] - s.x, NAV.z[q] - s.z) > 5 || !findPath(a[0], 0, a[1], NAV.x[q], NAV.y[q], NAV.z[q])) err = s.n + ' hedefine yol yok.'; }
  loadMap(old); return err;
}
let MAPKEY = 'iskele';
/** Haritayı değiştir (sunucu ve istemci aynı anda çağırabilir; aynıysa bir şey yapmaz) */
function useMap(id, rows, theme, name) {
  const own = id === 'ozel' && mapValid(rows), key = own ? 'ozel:' + theme + rows.join('') : MAPS[id] ? id : 'iskele'; if (key === MAPKEY) return false;
  TRACK = null; MAPKEY = key; loadMap(own ? { n: cleanName(name), rows, theme: ['gunbatimi', 'gece', 'firtina', 'oglen'].includes(theme) ? theme : 'gunbatimi', tower: 'fener', cam: null } : MAPS[key]); if (typeof W3 !== 'undefined' && W3) W3.build(); return true;
}
loadMap(MAPS.iskele);

/** Arena haritası kodu (IMB1) → {n, theme, rows} ya da null */
function parseArena(s) { try { s = String(s).trim(); if (s.length > 6000) return null; const [n, t, z] = JSON.parse(decodeURIComponent(escape(atob(s.replace(/^IMB1\./, ''))))), f = z.replace(/(.)\{(\d+)\}/g, (m, c, k) => c.repeat(Math.min(2000, +k))), rows = Array.from({ length: ROWS }, (_, i) => f.slice(i * COLS, i * COLS + COLS)); return mapValid(rows) ? { n: cleanName(n), theme: ['gunbatimi', 'gece', 'firtina', 'oglen'].includes(t) ? t : 'gunbatimi', rows } : null; } catch { return null; } }

let TRACK = null;
// ───────────────────────── parkur motoru: Rüzgâr Sörfü ve Taş Sektirme ─────────────────────────
// Parkur bir parça zinciridir. Her parça bir öncekinin çıkışına göre konur: [tür, ileri, yana, yukarı, dönüş(×15°), a, b, c, d]
// b başlangıç(en, boy) · p platform(en, boy) · t taş(boyut×½ m, batar mı) · r rampa(boy, kıvrım×15°, iniş, yüz 0 iki 1 sol 2 sağ)
// k kontrol halkası(yarıçap) · f rüzgâr halkası(güç) · z yaylı taş(boyut×½ m, güç) · w duvar(en, boy) · s bitiş(yarıçap)
// Bu dosya hem oyunda hem de GitHub'daki topluluk denetiminde (Node) çalışır.
const TICK = 1 / 120, TP = { g: 20, run: 6.4, acc: 10, air: 150, cap: .78, fr: 5, stop: 2, jump: 7.4, r: .34, h: 1.8, max: 95, lip: .55 };
const RAMP_H = 8, RAMP_W = 6.1; // yaklaşık 53° eğim: üzerinde durulmaz, kayılır
const PTYPES = { b: { n: 'Başlangıç', d: [0, 0, 0, 0, 9, 9] }, r: { n: 'Rampa', d: [8, 0, -5, 0, 32, 0, 5, 0] }, t: { n: 'Taş', d: [5, 0, 0, 0, 6, 0] }, p: { n: 'Platform', d: [3, 0, 0, 0, 6, 6] }, k: { n: 'Kontrol halkası', d: [4, 0, 0, 0, 5] }, f: { n: 'Rüzgâr halkası', d: [6, 0, 0, 0, 8] }, z: { n: 'Yaylı taş', d: [5, 0, 0, 0, 6, 12] }, w: { n: 'Duvar', d: [3, 0, 0, 0, 3, 4] }, s: { n: 'Bitiş', d: [10, 0, -4, 0, 6] } };
const PLIM = { b: [[4, 16], [4, 20]], r: [[10, 70], [-12, 12], [-14, 24], [0, 2]], t: [[3, 14], [0, 1]], p: [[2, 24], [2, 40]], k: [[3, 9]], f: [[3, 20]], z: [[4, 12], [8, 22]], w: [[1, 16], [1, 12]], s: [[4, 12]] };
const TMAX = 160;

/** Parça listesini denetleyip güvenli sınırlara çek; bozuksa null */
function cleanPieces(P) {
  if (!Array.isArray(P) || P.length < 2 || P.length > TMAX) return null; const o = [], I = (v, a, b) => clamp(Math.round(+v) || 0, a, b);
  for (const q of P) { if (!Array.isArray(q) || !PLIM[q[0]]) return null; const L = PLIM[q[0]], d = PTYPES[q[0]].d; o.push([q[0], I(q[1], -20, 90), I(q[2], -50, 50), I(q[3], -60, 30), I(q[4], -12, 12), ...L.map((l, i) => I(q[5 + i] ?? d[4 + i], ...l))]); }
  if (o[0][0] !== 'b' || o.filter(q => q[0] === 'b').length !== 1 || o.at(-1)[0] !== 's' || o.filter(q => q[0] === 's').length !== 1) return null; o[0][1] = o[0][2] = o[0][3] = o[0][4] = 0; return o;
}

// ───────── dışbükey cisimler (düzlem listesi) ─────────
function hull(V, F, kind, i) {
  const c = [0, 0, 0]; for (const v of V) for (let k = 0; k < 3; k++) c[k] += v[k] / V.length; const pl = [], mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9]; for (const v of V) for (let k = 0; k < 3; k++) { mn[k] = Math.min(mn[k], v[k]); mx[k] = Math.max(mx[k], v[k]); }
  for (const f of F) { let x = 0, y = 0, z = 0; for (let k = 0; k < f.length; k++) { const a = V[f[k]], b = V[f[(k + 1) % f.length]]; x += (a[1] - b[1]) * (a[2] + b[2]); y += (a[2] - b[2]) * (a[0] + b[0]); z += (a[0] - b[0]) * (a[1] + b[1]); } const l = Math.hypot(x, y, z) || 1; x /= l; y /= l; z /= l; const v = V[f[0]]; if ((v[0] - c[0]) * x + (v[1] - c[1]) * y + (v[2] - c[2]) * z < 0) { x = -x; y = -y; z = -z; } let d = -1e9; for (const q of V) d = Math.max(d, q[0] * x + q[1] * y + q[2] * z); pl.push([x, y, z, d]); }
  for (let k = 0; k < 3; k++) for (const s of [1, -1]) { const n = [0, 0, 0, s > 0 ? mx[k] : -mn[k]]; n[k] = s; if (!pl.some(p => p[k] * s > .999)) pl.push(n); } return { pl, mn, mx, kind, i, V };
}
const boxHull = (x, y, z, c, s, w, h, l, kind, i) => { const P = (a, b, d) => [x + c * a - s * d, y + b, z - s * a - c * d]; const V = [P(-w, 0, 0), P(w, 0, 0), P(w, 0, l), P(-w, 0, l), P(-w, -h, 0), P(w, -h, 0), P(w, -h, l), P(-w, -h, l)]; return hull(V, [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [2, 3, 7, 6], [1, 2, 6, 5], [0, 3, 7, 4]], kind, i); };
/** Normal haritaların kutuları da aynı motorla gezilebilsin (seken hareket seçeneği) */
const boxBrushes = () => BOX.map(b => ({ mn: [b.x0, b.y0, b.z0], mx: [b.x1, b.y1, b.z1], pl: [[1, 0, 0, b.x1], [-1, 0, 0, -b.x0], [0, 1, 0, b.y1], [0, -1, 0, -b.y0], [0, 0, 1, b.z1], [0, 0, -1, -b.z0]], kind: 'x' }));

/** Zinciri dünyaya yerleştir: çarpışma cisimleri, halkalar, rampa kesitleri */
function buildTrack(def) {
  const P = [], br = [], trig = []; let x = 0, y = 0, z = 0, a = 0, minY = 1e9, len = 0;
  def.P.forEach((q, i) => {
    a += q[4] * PI15; let c = Math.cos(a), s = Math.sin(a); x += c * q[2] - s * q[1]; z += -s * q[2] - c * q[1]; y += q[3]; const e = { t: q[0], i, x, y, z, a, q }; P.push(e); const [A, B, C, D] = q.slice(5), top = (w, l, h, k) => { br.push(boxHull(x, y, z, c, s, w / 2, h, l, k, i)); }, go = l => { x -= s * l; z -= c * l; len += l; };
    if (q[0] === 'b' || q[0] === 'p') { top(A, B, 1, q[0]); go(B); }
    else if (q[0] === 't' || q[0] === 'z') { const w = A / 2; br.push(boxHull(x + s * w / 2, y, z + c * w / 2, c, s, w / 2, 1.2, w, q[0], i)); br.at(-1).sink = q[0] === 't' && B; br.at(-1).pw = q[0] === 'z' ? B : 0; }
    else if (q[0] === 'w') br.push(boxHull(x + s * .3, y + B, z + c * .3, c, s, A / 2, B + 1, .6, 'w', i));
    else if ('kfs'.includes(q[0])) { trig.push({ t: q[0], i, x, y: y + 1, z, a, r: q[0] === 'f' ? 4.5 : A, pw: q[0] === 'f' ? A : 0 }); if (q[0] === 's') { br.push(boxHull(x, y - 6, z, c, s, 14, 1.4, 40, 's', i)); go(1); } }
    else if (q[0] === 'r') {
      const T = B * PI15, N = Math.max(2, Math.ceil(Math.max(A / 6, Math.abs(B) * 2.6))), S = [], st = A / N; let X = x, Y = y, Z = z; for (let j = 0; j <= N; j++) { const h = a + T * j / N; S.push([X, Y, Z, Math.cos(h), Math.sin(h)]); if (j < N) { const m = a + T * (j + .5) / N; X -= Math.sin(m) * st; Z -= Math.cos(m) * st; Y -= C / N; } }
      const at = (v, lat, up) => [v[0] + v[3] * lat, v[1] + up, v[2] - v[4] * lat], ext = (u, v, k) => [v[0] + (v[0] - u[0]) * k, v[1] + (v[1] - u[1]) * k, v[2] + (v[2] - u[2]) * k, v[3], v[4]], ov = .5 / st;
      for (let j = 0; j < N; j++) for (const sd of [-1, 1]) { // her dilim iki yarım; içbükey yarım geriye, dışbükey yarım ileriye taşar ki ek yerlerinde takılma olmasın
        if (D === 1 && sd > 0 || D === 2 && sd < 0) continue; const conc = B * -sd >= 0, u = conc && j ? ext(S[j + 1], S[j], ov) : S[j], v = !conc && j < N - 1 ? ext(S[j], S[j + 1], ov) : S[j + 1], w = sd * RAMP_W, bk = D ? -sd * .5 : 0, V = [at(u, 0, 0), at(u, w, -RAMP_H), at(u, bk, -RAMP_H), at(v, 0, 0), at(v, w, -RAMP_H), at(v, bk, -RAMP_H)]; br.push(hull(V, [[0, 1, 4, 3], [0, 2, 5, 3], [1, 2, 5, 4], [0, 1, 2], [3, 4, 5]], 'r', i)); br.at(-1).pl.forEach((p, m) => { p[4] = m === 3 && !j ? 2 : m === 0 || m === 2 || m === 4 && j === N - 1 || m === 1 && D || p[1] > .99 ? 0 : 1; }); }
      e.S = S; e.L = A; e.side = D; x = X; y = Y; z = Z; a += T; len += A;
    }
    e.ex = x; e.ey = y; e.ez = z; e.ea = a; e.lo = Math.min(e.y, y) - (q[0] === 'r' ? RAMP_H : q[0] === 's' ? 9 : 1.2); minY = Math.min(minY, e.lo);
  });
  const up = 9 - minY; for (const e of P) { e.y += up; e.ey += up; e.lo += up; if (e.S) for (const v of e.S) v[1] += up; } for (const t of trig) t.y += up; for (const b of br) { b.mn[1] += up; b.mx[1] += up; for (const p of b.pl) p[3] += p[1] * up; for (const v of b.V) v[1] += up; }
  const b = P[0]; return { def, P, br, trig, len, nk: trig.filter(t => t.t === 'k').length, start: { x: b.x - Math.sin(b.a) * 2.2, y: b.y, z: b.z - Math.cos(b.a) * 2.2, a: b.a, w: b.q[5], l: b.q[6] } };
}
const PI15 = Math.PI / 12;

// ───────── süpürme testi: kutu, cisimlere çarpar mı ─────────
const TR = { f: 1, x: 0, y: 1, z: 0, b: null, solid: false };
function trace(L, x0, y0, z0, x1, y1, z1, h = TP.h, off) {
  const r = TP.r, H = h / 2, cy0 = y0 + H, cy1 = y1 + H, ax = Math.min(x0, x1) - r - .1, bx = Math.max(x0, x1) + r + .1, ay = Math.min(y0, y1) - .1, by = Math.max(y0, y1) + h + .1, az = Math.min(z0, z1) - r - .1, bz = Math.max(z0, z1) + r + .1; TR.f = 1; TR.b = null; TR.solid = false;
  for (let q = 0; q < L.length; q++) {
    const b = L[q], n = b.mn, m = b.mx; if (bx < n[0] || ax > m[0] || by < n[1] || ay > m[1] || bz < n[2] || az > m[2] || b.off) continue; let en = -1, lv = 1, hit = null, out = false, miss = false, bs = null, ba = -1e9, sd = 0;
    for (const p of b.pl) { const d = p[3] + Math.abs(p[0]) * r + Math.abs(p[1]) * H + Math.abs(p[2]) * r, a = p[0] * x0 + p[1] * cy0 + p[2] * z0 - d, c = p[0] * x1 + p[1] * cy1 + p[2] * z1 - d; if (!p[4] && a > ba) { ba = a; bs = p; } if (p === b.pl[0]) sd = a; if (a > 0) out = true; if (a > 0 && (c >= .002 || c >= a - 1e-5)) { miss = true; break; } if (a <= 0 && c <= 0) continue; if (a > c) { const f = Math.max(0, (a - .002) / (a - c)); if (f > en) { en = f; hit = p; } } else { const f = Math.min(1, (a + .002) / (a - c)); if (f < lv) lv = f; } }
    if (miss) continue; if (!out) { TR.solid = true; TR.f = 0; TR.b = b; TR.n = bs; TR.a = ba; return TR; } if (hit && en < lv && en < TR.f) { TR.i = 0; if (hit[4]) bs = b.pl[0]; if (hit[4] === 1 || hit[4] === 2 && sd > -1.4) { hit = bs; TR.i = 1; TR.a = sd; } TR.f = en; TR.x = hit[0]; TR.y = hit[1]; TR.z = hit[2]; TR.b = b; }
  } void off; return TR;
}
/** Çarpan yüzeyler boyunca kay */
function slide(p, L, dt, h) {
  const ox = p.vx, oy = p.vy, oz = p.vz; let left = dt, pl = [];
  for (let i = 0; i < 5; i++) {
    const dx = p.vx * left, dy = p.vy * left, dz = p.vz * left; if (dx * dx + dy * dy + dz * dz < 1e-12) return; trace(L, p.x, p.y, p.z, p.x + dx, p.y + dy, p.z + dz, h); if (TR.solid) { const u = TR.n || [0, 1, 0], e = .004 - Math.max(TR.a, -.2); p.x += u[0] * e; p.y += u[1] * e; p.z += u[2] * e; const d = p.vx * u[0] + p.vy * u[1] + p.vz * u[2]; if (d < 0) { p.vx -= u[0] * d; p.vy -= u[1] * d; p.vz -= u[2] * d; } if (++p.stk > 60) { p.y += .1; p.stk = 0; } continue; }
    if (i === 0 || TR.f > 0) p.stk = 0; let f = TR.f, n = [TR.x, TR.y, TR.z], b = TR.b;
    if (f < .1 && p.rn && b?.kind === 'r' && n[0] * p.rn[0] + n[1] * p.rn[1] + n[2] * p.rn[2] < .985) { const u = p.rn, e = .05; trace(L, p.x + u[0] * e, p.y + u[1] * e, p.z + u[2] * e, p.x + u[0] * e + dx, p.y + u[1] * e + dy, p.z + u[2] * e + dz, h); if (!TR.solid && TR.f > f + .1) { p.x += u[0] * e; p.y += u[1] * e; p.z += u[2] * e; f = TR.f; n = [TR.x, TR.y, TR.z]; b = TR.b; } } // rampa ek yeri düzeltmesi
    if (f > 0) { p.x += dx * f; p.y += dy * f; p.z += dz * f; pl = []; } if (f >= 1) return; if (TR.i && TR.a < .003) { const e = Math.min(.3, .004 - TR.a); p.x += n[0] * e; p.y += n[1] * e; p.z += n[2] * e; } left -= left * f; p.hit = b; if (n[1] > .1 && n[1] < .7) { p.rn = n; p.rt = 0; } pl.push(n); let ok = false;
    for (let j = 0; j < pl.length && !ok; j++) { const k = pl[j], d = (p.vx * k[0] + p.vy * k[1] + p.vz * k[2]) * 1.0005, v = [p.vx - k[0] * d, p.vy - k[1] * d, p.vz - k[2] * d]; if (pl.every((q, m) => m === j || v[0] * q[0] + v[1] * q[1] + v[2] * q[2] >= -1e-4)) { p.vx = v[0]; p.vy = v[1]; p.vz = v[2]; ok = true; } }
    if (!ok) { if (pl.length !== 2) { p.vx = p.vy = p.vz = 0; return; } const [u, w] = pl, c = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], l = Math.hypot(...c) || 1, d = (c[0] * p.vx + c[1] * p.vy + c[2] * p.vz) / l / l; p.vx = c[0] * d; p.vy = c[1] * d; p.vz = c[2] * d; }
    if (p.vx * ox + p.vy * oy + p.vz * oz <= 0) { p.vx = p.vy = p.vz = 0; return; }
  }
}
/** Bir fizik adımı. wx,wz: istenen yatay yön (en çok 1), jump: zıplama basılı (yere değdiği an seker), o: ayarlar */
function pstep(p, L, wx, wz, jump, dt = TICK, o = TP, h = TP.h) {
  p.rt = (p.rt || 0) + dt; if (p.rt > .15) p.rn = null; p.stk ||= 0; const wl = Math.min(1, Math.hypot(wx, wz)), ux = wl ? wx / Math.hypot(wx, wz) : 0, uz = wl ? wz / Math.hypot(wx, wz) : 0, ws = wl * o.run * (o.k ?? 1);
  let gb = null; if (p.vy < 3.6) { trace(L, p.x, p.y, p.z, p.x, p.y - .06, p.z, h); if (!TR.solid && TR.f < 1 && TR.y >= .7) { gb = TR.b; p.y -= .06 * TR.f; } } if (gb?.kind === 'r') { const n = gb.pl[0], l = Math.hypot(n[0], n[2]) || 1; p.vx += n[0] / l * 14 * dt; p.vz += n[2] / l * 14 * dt; if (p.vy < 0) p.vy = 0; gb = null; } const was = p.ground; p.ground = !!gb; if (gb && !was) { p.land = -p.vy; p.lb = gb; } if (gb) p.gb = gb;
  if (gb && jump) { p.vy = o.jump; p.ground = false; p.jn = (p.jn || 0) + 1; p.step0 = 1; }
  if (p.ground) {
    p.vy = 0; const v = Math.hypot(p.vx, p.vz); if (v > .01) { const k = Math.max(0, v - Math.max(v, o.stop) * o.fr * dt) / v; p.vx *= k; p.vz *= k; } const add = ws - (p.vx * ux + p.vz * uz); if (add > 0) { const a = Math.min(add, o.acc * ws * dt); p.vx += ux * a; p.vz += uz * a; }
    const s = [p.x, p.y, p.z, p.vx, p.vz]; slide(p, L, dt, h); // basamak: takıldıysa yukarıdan dene
    if (o.step !== 0 && (Math.abs(p.vx - s[3]) + Math.abs(p.vz - s[4]) > .01)) { const d = [p.x, p.y, p.z, p.vx, p.vz], q = { ...p, x: s[0], y: s[1], z: s[2], vx: s[3], vy: 0, vz: s[4] }; trace(L, q.x, q.y, q.z, q.x, q.y + .42, q.z, h); if (!TR.solid) { q.y += .42 * TR.f; slide(q, L, dt, h); trace(L, q.x, q.y, q.z, q.x, q.y - .46, q.z, h); if (!TR.solid && TR.f < 1 && TR.y >= .7) { q.y -= .46 * TR.f; if (Math.hypot(q.x - s[0], q.z - s[2]) > Math.hypot(d[0] - s[0], d[2] - s[2]) + .001) { p.step = (p.step || 0) + q.y - p.y; p.x = q.x; p.y = q.y; p.z = q.z; p.vx = q.vx; p.vz = q.vz; p.vy = 0; } } } }
  } else {
    if (p.low) { const ax = ux * 6.2 - p.vx, az = uz * 6.2 - p.vz, d = Math.hypot(ax, az), k = d > .01 ? Math.min(1, 15 * dt / d) : 0; p.vx += ax * k; p.vz += az * k; } else if (wl) { const add = Math.min(ws, o.cap * Math.min(1, wl * 1.0001)) - (p.vx * ux + p.vz * uz); if (add > 0) { const a = Math.min(add, o.air * ws * dt); p.vx += ux * a; p.vz += uz * a; } } p.vy -= o.g * dt / 2; const s = [p.x, p.y, p.z, p.vx, p.vy, p.vz], sp = Math.hypot(p.vx, p.vz); p.hit = null; slide(p, L, dt, h);
    if (o.lip && p.hit && 'tpzb'.includes(p.hit.kind) && Math.hypot(p.vx, p.vz) < sp * .9 && p.hit.mx[1] - s[1] > 0 && p.hit.mx[1] - s[1] < o.lip) { const d = [p.x, p.y, p.z, p.vx, p.vy, p.vz], y = p.hit.mx[1] + .004; trace(L, s[0], s[1], s[2], s[0], y, s[2], h); if (!TR.solid && TR.f >= 1) { p.x = s[0]; p.y = y; p.z = s[2]; p.vx = s[3]; p.vy = Math.max(0, s[4]); p.vz = s[5]; slide(p, L, dt, h); p.step = (p.step || 0) + y - s[1]; } else [p.x, p.y, p.z, p.vx, p.vy, p.vz] = d; } // kenara azıcık yetişemediysen çıkıverirsin
    p.vy -= o.g * dt / 2;
  }
  const v = Math.hypot(p.vx, p.vy, p.vz); if (v > TP.max) { const k = TP.max / v; p.vx *= k; p.vy *= k; p.vz *= k; }
}

// ───────── koşu: başlangıç, halkalar, düşme, bitiş ─────────
/** T parkurunda tek oyuncunun koşusu. Dönen olaylar: 'go' 'cp' 'fan' 'pad' 'fall' 'fin' 'sink' */
class Run {
  constructor(T) { this.T = T; this.p = { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, stk: 0 }; this.off = new Map(); this.reset(); }
  reset() { const s = this.T.start; Object.assign(this.p, { x: s.x, y: s.y + .02, z: s.z, vx: 0, vy: 0, vz: 0, ground: true, rn: null, step: 0 }); this.n = 0; this.on = false; this.done = false; this.cp = null; this.ci = 0; this.pi = 0; this.sp = []; this.falls = 0; this.rec = []; this.cd = {}; this.cl = {}; this.back(); return s.a; }
  back() { for (const b of this.off.keys()) b.off = false; this.off.clear(); this.pt = 0; }
  ms() { return Math.round(this.n * TICK * 1000); }
  inStart() { const s = this.T.P[0], dx = this.p.x - s.x, dz = this.p.z - s.z, c = Math.cos(s.a), q = Math.sin(s.a), lat = dx * c - dz * q, f = -dx * q - dz * c; return Math.abs(lat) < s.q[5] / 2 + .4 && f > -.4 && f < s.q[6] + .4 && this.p.y > s.y - 1.5 && this.p.y < s.y + 5; }
  /** Son kontrol noktasına dön; döndürdüğü değer bakış açısıdır */
  respawn() { const o = this.cp, c = o && this.T.gcp?.[o.i] || o; this.falls++; this.back(); if (!c) { const f = this.falls, y = this.reset(); this.falls = f; return y; } Object.assign(this.p, { x: c.x, y: c.y, z: c.z, vx: c.vx, vy: c.vy, vz: c.vz, ground: false, rn: null, step: 0 }); this.pi = c.pi; return c.yaw; }
  tick(wx, wz, jump, yaw = 0) {
    const p = this.p, T = this.T, ox = p.x, oy = p.y, oz = p.z; let ev = null; if (this.done) { pstep(p, T.br, 0, 0, false); return null; }
    pstep(p, T.br, wx, wz, jump); const b = p.ground || p.step0 ? p.gb : null; p.step0 = 0;
    if (b?.pw && p.vy < b.pw) { p.vy = b.pw; p.ground = false; ev = 'pad'; } if (b?.sink) { b.tt = (b.tt || 0) + TICK; if (b.tt > .3 && p.ground) { b.off = true; b.tt = 0; this.off.set(b, 1.6); ev = 'sink'; } } else if (this.lb?.tt && this.lb !== b) this.lb.tt = 0; if (b) this.lb = b;
    for (const [q, t] of this.off) if (t - TICK <= 0) { q.off = false; this.off.delete(q); } else this.off.set(q, t - TICK);
    if (!this.on) { const v = Math.hypot(p.vx, p.vz); if (v > 8.2) { p.vx *= 8.2 / v; p.vz *= 8.2 / v; } if (!this.inStart()) { this.on = true; this.n = 0; ev = 'go'; } } else { this.n++; if (this.n % 12 === 0 && this.rec.length < 6000) this.rec.push([p.x, p.y, p.z, yaw]); }
    for (const t of T.trig) { // halkadan geçiş
      const fx = -Math.sin(t.a), fz = -Math.cos(t.a), d0 = (ox - t.x) * fx + (oz - t.z) * fz, d1 = (p.x - t.x) * fx + (p.z - t.z) * fz; if (t.t !== 's' ? !(d0 <= 0 && d1 > 0) : d1 < -1.5 || d1 > 40) continue; const lat = (p.x - t.x) * Math.cos(t.a) - (p.z - t.z) * Math.sin(t.a), h = p.y + .9 - t.y;
      if (t.t === 's') { if (this.on && Math.abs(lat) < 15 && h < t.r + 10 && h > -15 && (Math.hypot(lat, h) < t.r + 1 && d0 <= 0 && d1 > 0 || d1 > 0 && p.y < t.y)) { if (this.ci < T.nk) continue; this.done = true; ev = 'fin'; } continue; }
      if (Math.hypot(lat, h) > t.r + .6) continue; if (t.t === 'f') { const v = Math.hypot(p.vx, p.vy, p.vz) || 1, k = Math.min(TP.max, v + t.pw) / v; p.vx *= k; p.vz *= k; p.vy = p.vy * k + 1.5; ev = 'fan'; }
      else if (!this.cd[t.i]) { this.cd[t.i] = 1; this.ci++; this.sp.push(this.ms()); this.cp = { x: p.x, y: p.y, z: p.z, vx: p.vx, vy: p.vy, vz: p.vz, yaw, pi: this.pi, i: t.i }; this.cl[t.i] = this.cp; ev = 'cp'; }
    }
    // ilerleme: en yakın parçayı takip et; altına çok düştüyse koşu biter
    if (this.on && (this.pt = (this.pt || 0) + 1) % 6 === 0) { let bi = this.pi, bd = 1e9; for (let i = this.pi; i < Math.min(T.P.length, this.pi + 4); i++) { const e = T.P[i], q = e.S ? e.S.reduce((m, v) => Math.min(m, Math.hypot(v[0] - p.x, v[2] - p.z)), 1e9) : Math.hypot(e.x - p.x, e.z - p.z); if (q < bd - .5) { bd = q; bi = i; } } this.pi = bi; }
    let lo = 1e9; for (let i = Math.max(0, this.pi - 1); i < Math.min(T.P.length, this.pi + 3); i++) lo = Math.min(lo, T.P[i].lo); if (p.y < lo - 7) ev = 'fall'; return ev;
  }
}

// ───────── deneme botu: parkuru gerçekten bitirebiliyor mu ─────────
class Pilot {
  constructor(T) { this.T = T; this.r = new Run(T); this.i = 0; this.yaw = T.start.a; this.k = 0; this.wait = 0; }
  /** Havada hızı (ux,uz) yatay hızına doğru çevir; insanın yapabileceği kadar */
  steer(ux, uz, lim = 1) { const p = this.r.p, dx = ux - p.vx, dz = uz - p.vz, d = Math.hypot(dx, dz), v = Math.hypot(p.vx, p.vz) || .01; if (d < .12) return [0, 0]; const tx = p.vx / v, tz = p.vz / v, al = dx * tx + dz * tz, sx = -tz, sz = tx, sd = dx * sx + dz * sz; if (al < -.6 && Math.abs(sd) < 1.5) return [dx / d * .06, dz / d * .06]; if (Math.abs(sd) > .25) { const s = Math.sign(sd), m = clamp(Math.abs(sd) * .9, .05, .55) * lim; return [sx * s * m, sz * s * m]; } if (al > .3) { this.zz = (this.zz || 0) + 1; const s = this.zz % 2 ? 1 : -1; return this.zz % 4 < 2 ? [sx * s * .5 * lim, sz * s * .5 * lim] : [0, 0]; } return [0, 0]; }
  tick() {
    const r = this.r, p = r.p, T = this.T, P = T.P; let e = P[this.i], w = [0, 0], jump = true; const air = t => { const c = p.vy * p.vy + 2 * TP.g * (p.y - t); return c < 0 ? .2 : (p.vy + Math.sqrt(c)) / TP.g; };
    const adv = () => { this.i++; this.sd = 0; this.jl = p.jn; e = P[this.i]; }; if (!e) return null;
    if (e.t === 'b') { const n = P[1], fx = -Math.sin(e.a), fz = -Math.cos(e.a), f = (p.x - e.x) * fx + (p.z - e.z) * fz; w = [fx, fz]; jump = f > e.q[6] - .45 && n?.t !== 'r'; if (f > e.q[6] + .2) adv(); }
    if (e && 'kfs'.includes(e.t)) { const fx = -Math.sin(e.a), fz = -Math.cos(e.a); if ((p.x - e.x) * fx + (p.z - e.z) * fz > 0 && e.t !== 's') adv(); else { const d = Math.hypot(e.x - p.x, e.z - p.z), v = Math.max(3, Math.hypot(p.vx, p.vz)); w = this.steer((e.x - p.x) / d * v, (e.z - p.z) / d * v); } }
    if (e && e.t === 'w') { adv(); }
    if (e && e.t === 'r') {
      let bs = 0, bd = 1e9, V = e.S; for (let j = 0; j < V.length - 1; j++) { const a = V[j], b = V[j + 1], dx = b[0] - a[0], dz = b[2] - a[2], L2 = dx * dx + dz * dz, t = ((p.x - a[0]) * dx + (p.z - a[2]) * dz) / L2, q = clamp(t, j ? 0 : -9, j === V.length - 2 ? 9 : 1), d = Math.hypot(p.x - a[0] - dx * q, p.z - a[2] - dz * q); if (d < bd) { bd = d; bs = j + q; } }
      const j = clamp(Math.floor(bs), 0, V.length - 2), t = bs - j, a = V[j], b = V[j + 1], X = lerp(a[0], b[0], t), Y = lerp(a[1], b[1], t), Z = lerp(a[2], b[2], t), l = Math.hypot(b[0] - a[0], b[2] - a[2]), tx = (b[0] - a[0]) / l, tz = (b[2] - a[2]) / l, rx = -tz, rz = tx, lat = (p.x - X) * rx + (p.z - Z) * rz;
      if (!this.sd) { const B = e.q[6]; this.sd = e.side ? (e.side === 1 ? -1 : 1) : B > 0 ? -1 : B < 0 ? 1 : Math.sign(lat) || 1; } const sd = this.sd, on = p.rn && p.rt < .05;
      if (bs >= V.length - 1.02) { adv(); if (e) return this.tick(); } else if (on) { const dep = Y - p.y, want = RAMP_H * lerp(.5, .4, clamp(bs / (V.length - 1), 0, 1)); w = dep > want ? [-sd * rx, -sd * rz] : [0, 0]; }
      else { const ty = air(Y - RAMP_H * .5), dep = clamp(Y - p.y + (-p.vy) * .25, RAMP_H * .12, RAMP_H * .75), L = sd * (dep * RAMP_W / RAMP_H + .55), v = Math.max(4, Math.hypot(p.vx, p.vz)), k = clamp((L - lat) / Math.max(.25, Math.min(ty, .6)), -v * .6, v * .6), f = Math.sqrt(Math.max(1, v * v - k * k)); w = this.steer(tx * f + rx * k, tz * f + rz * k); }
    } else if (e && 'tpz'.includes(e.t)) {
      const nx = -Math.sin(e.a), nz = -Math.cos(e.a), half = e.t === 'p' ? Math.min(e.q[6] / 2, 3) : 0, gx = e.x + nx * half, gz = e.z + nz * half, near = p.y < e.y + .6 && Math.hypot(p.x - gx, p.z - gz) < (e.t === 'p' ? Math.max(e.q[5], e.q[6]) : e.q[5] / 2) * .75 + .5;
      if (near && (p.jn || 0) > (this.jl || 0) || e.t === 'z' && near && p.vy > 5) { adv(); if (e) return this.tick(); } else {
        const T0 = Math.max(.05, air(e.y)), d = Math.hypot(gx - p.x, gz - p.z) || 1, ax = (gx - p.x) / d, az = (gz - p.z) / d; if (p.ground) w = [ax, az]; else { // ineceği yeri tahmin et; taşın üstündeyse hiç karışma
          const tol = (e.t === 'p' ? 1.4 : e.q[5] / 2 * .3), ix = p.x + p.vx * T0 - gx, iz = p.z + p.vz * T0 - gz, l = Math.hypot(ix, iz); if (l > tol) { const k = (l - tol * .5) / l / T0; w = this.steer(p.vx - ix * k, p.vz - iz * k); } }
      }
    }
    const v = Math.hypot(p.vx, p.vz); if (v > 1) { const y = Math.atan2(-p.vx, -p.vz); let d = y - this.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); this.yaw += d * .08; } return r.tick(w[0], w[1], jump, this.yaw);
  }
}
/** Kılavuz koşu: bot bitirebiliyorsa hayaletini ve halka geçişlerini parkura ekle */
function guide(T) { if (T.gd !== undefined) return T.gd; const s = solve(T, 240); T.gcp = s.ok ? s.cl : null; return T.gd = s.ok ? parseGhost(ghostCode(s.rec, s.ms)) : null; }
/** Parkuru botla koştur: {ok, ms, rec} */
function solve(T, max = 400) { const b = new Pilot(T); for (let k = 0; k < max * 120; k++) { const e = b.tick(); if (e === 'fin') { b.r.rec.push([b.r.p.x, b.r.p.y, b.r.p.z, b.yaw]); b.r.back(); return { ok: true, ms: b.r.ms(), rec: b.r.rec, i: b.i, cl: b.r.cl }; } if (e === 'fall') break; } b.r.back(); return { ok: false, i: b.i, ms: b.r.ms(), rec: b.r.rec }; }

// ───────── parkur üretici: botun uçuşuna göre sıradaki parçayı koyar, sonra baştan doğrular ─────────
const rng = s => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
/** o: {kind:'sorf'|'sekme', n: rampa/taş sayısı, z: zorluk 0–1, seed} */
function genTrack(o) { for (let t = 0; t < 14; t++) { const R = rng(o.seed * 101 + t * 7919), P = o.kind === 'sorf' ? genSurf(R, o.n, o.z) : genHop(R, o.n, o.z); if (!P) continue; const c = cleanPieces(P); if (!c) continue; const s = solve(buildTrack({ P: c }), 300); if (s.ok) return { P: c, ms: s.ms }; } return null; }
/** Zincirin son çıkışına göre dünyadaki noktayı [ileri, yana, yukarı] tam sayılarına çevir */
const relTo = (e, h, x, y, z) => { const c = Math.cos(h), s = Math.sin(h), dx = x - e.ex, dz = z - e.ez; return [Math.round(-s * dx - c * dz), Math.round(c * dx - s * dz), Math.round(y - e.ey)]; };
/** Botu listenin sonuna kadar koştur; oradaki konum ve hızı ver */
function flyTo(P) { const T = buildTrack({ P }), b = new Pilot(T), n = P.length; for (let k = 0; k < 36000; k++) { if (b.tick() === 'fall') return null; if (b.i >= n) return { p: b.r.p, T, e: T.P[n - 1] }; } return null; }
function genSurf(R, n, z) {
  const ri = (a, b) => a + Math.floor(R() * (b - a + 1)), P = [['b', 0, 0, 0, 0, 9, 9], ['r', 3, R() < .5 ? 3 : -3, -1, 0, 30, 0, 7, 0]]; let last = 0;
  for (let i = 1; i < n; i++) {
    let ok = false; for (let t = 0; t < 10 && !ok; t++) {
      const f = flyTo(P); if (!f) return null; const { p, e } = f, v = Math.hypot(p.vx, p.vz), vv = Math.hypot(v, p.vy), tau = lerp(.55, .8, R()) + z * R() * .35, sd = last && R() < .6 + z * .2 ? -last : R() < .5 ? -1 : 1, head = Math.atan2(-p.vx, -p.vz), hq = Math.round((head - e.ea) / PI15), h = e.ea + hq * PI15;
      const X = p.x + p.vx * tau, Y = p.y + p.vy * tau - TP.g * tau * tau / 2, Z = p.z + p.vz * tau, vmax = lerp(21, 31, z), D = v > vmax ? -ri(2, 7) : v > vmax * .8 ? ri(-1, 4) : ri(4, 9), tr = R() < .25 ? 0 : ri(1, Math.round(lerp(4, 8, z))) * -sd, L = Math.round(clamp(Math.max(ri(26, 40), Math.abs(tr) * PI15 * lerp(27, 21, z)), 24, 66)), C = Math.cos(h), S = Math.sin(h), dep = RAMP_H * .34, lat = sd * (dep * RAMP_W / RAMP_H + .45), lead = Math.min(6, v * .22), lift = lead * D / L;
      const Q = [], cp = i % 3 === 0; let from = e; if (cp) { const k = .16, r = relTo(e, h, p.x + p.vx * k, p.y + p.vy * k - TP.g * k * k / 2 + .4, p.z + p.vz * k); Q.push(['k', r[0], r[1], r[2], hq, 5]); from = buildTrack({ P: [...P, ...Q] }).P.at(-1); }
      const r = relTo(from, h, X + S * lead - C * lat, Y + dep + lift, Z + C * lead + S * lat); Q.push(['r', r[0], r[1], r[2], cp ? 0 : hq, L, tr, D, 0]); if (r[0] < 1 || r[0] > 60) continue; const g = flyTo([...P, ...Q]); if (!g || Math.hypot(g.p.vx, g.p.vz) < 11) continue; P.push(...Q); last = sd; ok = true; void vv;
    } if (!ok) return null;
  }
  const f = flyTo(P); if (!f) return null; const { p, e } = f, tau = .7, hq = Math.round((Math.atan2(-p.vx, -p.vz) - e.ea) / PI15), r = relTo(e, e.ea + hq * PI15, p.x + p.vx * tau, p.y + p.vy * tau - TP.g * tau * tau / 2, p.z + p.vz * tau); P.push(['s', r[0], r[1], r[2], hq, 7]); return P;
}
function genHop(R, n, z) {
  const ri = (a, b) => a + Math.floor(R() * (b - a + 1)), P = [['b', 0, 0, 0, 0, 8, 8]], sz = () => Math.round(lerp(7, 4.4, z) + R() * 1.6); let v = 5.6, turn = 0;
  for (let i = 0; i < n; i++) {
    let ok = false; for (let t = 0; t < 9 && !ok; t++) {
      if (i && i % 9 === 0) { const Q = [['p', 4, 0, -1, 0, 6, ri(6, 9)], ['k', -2, 0, 0, 0, 5]]; if (flyTo([...P, ...Q])) { P.push(...Q); v = 6; ok = true; } continue; }
      const nv = clamp(v + lerp(.12, .42, z) * R(), 5.4, lerp(7.4, 10.5, z)), k = R(), dy = k < .16 + z * .14 ? 1 : k > .72 ? -ri(1, 2) : 0, air = (TP.jump + Math.sqrt(Math.max(.1, TP.jump ** 2 - 2 * TP.g * dy))) / TP.g; turn = R() < .3 ? 0 : clamp(turn + (R() < .5 ? -1 : 1), -2, 2); const s = sz(), d = Math.max(4, Math.round(nv * air * (t ? lerp(1, .8, t / 9) : 1))), pad = i > 5 && z > .25 && R() < .09, sink = z > .4 && R() < z * .35;
      const Q = pad ? [['z', d, 0, 0, turn, 7, ri(12, 15)], ['t', Math.round(nv * 1.05), 0, ri(3, 5), 0, 8, 0]] : [['t', d, 0, dy, turn, s, sink ? 1 : 0]]; if (flyTo([...P, ...Q])) { P.push(...Q); v = nv; ok = true; }
    } if (!ok) return null;
  } P.push(['s', 5, 0, 2, 0, 6]); return P;
}

// ───────── parkur kodu (IMP1) ve hayalet kodu (IMH1): kısa, bağlantıya sığar ─────────
const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', PORD = 'brtpkfzws', KINDS = ['sorf', 'sekme'], TTH = ['gunbatimi', 'oglen', 'gece', 'firtina'];
const PBASE = [[-20, 90], [-50, 50], [-60, 30], [-12, 12]], bitN = ([a, b]) => Math.ceil(Math.log2(b - a + 1));
const b64e = B => { let o = '', v = 0, n = 0; for (const b of B) { v = v << 8 | b; n += 8; while (n >= 6) { n -= 6; o += B64[v >> n & 63]; } v &= 63; } return n ? o + B64[v << 6 - n & 63] : o; };
const b64d = s => { const o = []; let v = 0, n = 0; for (const c of s) { const k = B64.indexOf(c); if (k < 0) return null; v = v << 6 | k; n += 6; if (n >= 8) { n -= 8; o.push(v >> n & 255); v &= (1 << n) - 1; } } return o; };
const cleanTitle = s => String(s || '').replace(/[^\p{L}\p{N} '’.!?-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 24) || 'Adsız parkur';
function trackCode(t) {
  let bits = ''; const put = (v, [a, b]) => { bits += (v - a).toString(2).padStart(bitN([a, b]), '0'); }; for (const q of t.P) { put(PORD.indexOf(q[0]), [0, 15]); PBASE.forEach((r, i) => put(q[1 + i], r)); PLIM[q[0]].forEach((r, i) => put(q[5 + i], r)); }
  let o = ''; for (let i = 0; i < bits.length; i += 6) o += B64[parseInt(bits.slice(i, i + 6).padEnd(6, '0'), 2)]; return 'IMP1.' + b64e(new TextEncoder().encode(JSON.stringify([cleanTitle(t.n), cleanName(t.by), KINDS.indexOf(t.kind), Math.max(0, TTH.indexOf(t.th))]))) + '.' + t.P.length + '.' + o;
}
function parseTrack(code) {
  try {
    const m = /^IMP1\.([\w-]{4,240})\.(\d{1,3})\.([\w-]{6,2600})$/.exec(String(code).trim()); if (!m) return null; const [n, by, k, th] = JSON.parse(new TextDecoder().decode(new Uint8Array(b64d(m[1])))); let bits = '', at = 0; for (const c of m[3]) bits += B64.indexOf(c).toString(2).padStart(6, '0');
    const get = ([a, b]) => { const w = bitN([a, b]), s = bits.slice(at, at += w); if (s.length < w) throw 0; return parseInt(s, 2) + a; }, P = []; for (let i = 0; i < +m[2]; i++) { const t = PORD[get([0, 15])]; if (!t) return null; P.push([t, ...PBASE.map(get), ...PLIM[t].map(get)]); }
    const c = cleanPieces(P); return c && KINDS[k] ? { n: cleanTitle(n), by: cleanName(by), kind: KINDS[k], th: TTH[th] || TTH[0], P: c, code: String(code).trim() } : null;
  } catch { return null; }
}
/** Koşu kaydı: saniyede 10 örnek; uzun koşularda seyrekleşir. rec: [[x,y,z,yaw]…], son örnek bitiş anı */
function ghostCode(rec, ms) {
  const n = rec.length, st = n > 1500 ? 4 : n > 750 ? 2 : 1, u = .1 * st, L = rec.filter((_, i) => i % st === 0 && i < n - 1); L.push(rec[n - 1]); const B = [1, st, ms >>> 24 & 255, ms >>> 16 & 255, ms >>> 8 & 255, ms & 255], w16 = v => { v = Math.round(v) & 65535; B.push(v >> 8, v & 255); }, yw = a => Math.round(a / TAU * 256) & 255; let q = null;
  for (const [x, y, z, a] of L) { const c = [x, y, z].map(v => Math.round(v / u)); if (!q) c.forEach(w16); else { const d = c.map((v, i) => v - q[i]); if (d.some(v => v > 127 || v < -127)) { B.push(128); c.forEach(w16); } else d.forEach(v => B.push(v & 255)); } B.push(yw(a)); q = c; } return 'IMH1.' + b64e(B);
}
function parseGhost(code) {
  try {
    const m = /^IMH1\.([\w-]{20,16000})$/.exec(String(code).trim()), B = m && b64d(m[1]); if (!B || B[0] !== 1 || ![1, 2, 4].includes(B[1])) return null; const st = B[1], u = .1 * st, ms = (B[2] * 16777216) + (B[3] << 16 | B[4] << 8 | B[5]), s16 = i => { const v = B[i] << 8 | B[i + 1]; return v > 32767 ? v - 65536 : v; }, s8 = v => v > 127 ? v - 256 : v; let i = 6, q = [s16(6), s16(8), s16(10)]; i = 12; const L = [[...q.map(v => v * u), s8(B[i++]) / 256 * TAU, 0]];
    while (i < B.length) { let tp = 0; if (B[i] === 128) { if (i + 8 > B.length) return null; q = [s16(i + 1), s16(i + 3), s16(i + 5)]; i += 7; tp = 1; } else { if (i + 4 > B.length) return null; q = [q[0] + s8(B[i]), q[1] + s8(B[i + 1]), q[2] + s8(B[i + 2])]; i += 3; } L.push([...q.map(v => v * u), s8(B[i++]) / 256 * TAU, tp]); } return { ms, st, dt: st * .1, L, code: String(code).trim() };
  } catch { return null; }
}
/** Hayaletin t (saniye) anındaki yeri: [x,y,z,yaw] ya da bittiyse null */
function ghostAt(g, t) { const L = g.L, k = t / g.dt, i = Math.floor(k); if (t < 0 || i >= L.length - 1) return null; const a = L[i], b = L[i + 1], end = g.ms / 1000 - (L.length - 2) * g.dt, f = i === L.length - 2 ? clamp((t - i * g.dt) / Math.max(.01, end), 0, 1) : k - i; if (b[4]) return a; return [lerp(a[0], b[0], f), lerp(a[1], b[1], f), lerp(a[2], b[2], f), a[3] + wrapA(b[3] - a[3]) * f]; }
const inBrush = (b, x, y, z, m) => x > b.mn[0] - m && x < b.mx[0] + m && y > b.mn[1] - m && y < b.mx[1] + m && z > b.mn[2] - m && z < b.mx[2] + m && b.pl.every(p => p[0] * x + p[1] * y + p[2] * z - p[3] < m);
/** Kayıt gerçekten bu parkurda ve bu fizikle koşulmuş olabilir mi? Sorun varsa açıklama döner. */
function verifyGhost(T, g) {
  const L = g.L, n = L.length, dt = g.dt, u = dt; if (n < 12) return 'Kayıt çok kısa.'; if (g.ms > 1200000) return 'Kayıt çok uzun.'; const lt = (n - 2) * dt * 1000; if (g.ms < lt - 120 || g.ms > lt + dt * 1000 + 220) return 'Süre ile kayıt uyuşmuyor.'; const s = T.P[0], fw = (t, p) => (p[0] - t.x) * -Math.sin(t.a) + (p[2] - t.z) * -Math.cos(t.a), sd = (t, p) => (p[0] - t.x) * Math.cos(t.a) - (p[2] - t.z) * Math.sin(t.a);
  if (Math.abs(sd(s, L[0])) > s.q[5] / 2 + 4 || fw(s, L[0]) < -5 || fw(s, L[0]) > s.q[6] + 6 || Math.abs(L[0][1] - s.y) > 4) return 'Koşu başlangıçtan başlamıyor.';
  const K = T.trig.filter(t => t.t === 'k'), done = new Set(), F = T.trig.find(t => t.t === 's'), near = (p, m) => T.br.some(b => inBrush(b, p[0], p[1] + .9, p[2], m)); const hop = [], st1 = g.st === 1; let mn0 = 0, bad = 0, fly = 0, air = 0, E = TP.g * L[0][1] + 60, bonus = 0;
  for (let i = 1; i < n; i++) {
    const a = L[i - 1], b = L[i], d = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), h = i === n - 1 ? Math.max(.02, g.ms / 1000 - (n - 2) * dt) : dt;
    if (b[4]) { const S = [...done].map(k => K[k]), ok = S.some(t => Math.hypot(b[0] - t.x, b[1] - t.y, b[2] - t.z) < t.r + 14); if (!ok) return 'Kayıtta açıklanamayan bir sıçrama var.'; bonus += 4000; continue; } if (d > TP.max * dt * 1.1 + u * 3) return 'Kayıtta imkânsız bir hız var.';
    K.forEach((t, k) => { if (done.has(k)) return; const A = fw(t, a), B = fw(t, b); if (A <= u && B >= -u && B - A > -.5 && Math.abs(A) < 20) { const f = clamp(-A / ((B - A) || 1), 0, 1), q = [0, 1, 2].map(j => lerp(a[j], b[j], f)); if (Math.hypot(sd(t, q), q[1] + .9 - t.y) < t.r + 1.2 + u) done.add(k); } });
    if (inBrushAny(T, b)) bad++; for (const t of T.trig) if (t.t === 'f' && Math.hypot(b[0] - t.x, b[1] - t.y, b[2] - t.z) < 14) bonus += 60 * t.pw * dt; for (const q of T.br) if ((q.pw || q.kind === 't' || q.kind === 'p') && Math.abs(b[1] - q.mx[1]) < 2.4 && b[0] > q.mn[0] - 2 && b[0] < q.mx[0] + 2 && b[2] > q.mn[2] - 2 && b[2] < q.mx[2] + 2) bonus += (q.pw ? q.pw * q.pw : 90) * dt * 4;
    if (i > 3 && i < n - 4 && !L.slice(i - 3, i + 4).some(q => q[4])) { const k = Math.max(1, Math.round(.3 / dt)); if (!L.slice(i - k, i + k + 1).some(q => near(q, 2)) && !T.trig.some(t => t.t === 'f' && Math.hypot(b[0] - t.x, b[1] - t.y, b[2] - t.z) < 14)) { air++; const ac = (L[i + k][1] - 2 * b[1] + L[i - k][1]) / (k * dt) ** 2; if (ac > -7 || ac < -36) fly++; } if (st1 && b[1] < a[1] - .01 && L[i + 1][1] > b[1] + .01) { if (mn0) hop.push(i - mn0); mn0 = i; } }
    const W = Math.max(1, Math.round(1 / dt)); if (i >= W && !L.slice(i - W, i + 1).some(q => q[4])) { const q = L[i - W], v = Math.hypot(b[0] - q[0], b[1] - q[1], b[2] - q[2]) / (W * dt); if (v * v / 2 + TP.g * b[1] > E + i * dt * 48 + bonus + v * 2) return 'Kayıttaki hız bu parkurda kazanılamaz.'; } void h;
  }
  { const k = Math.max(1, Math.round(.2 / dt)), lim = st1 ? -38 : -60; let c = 0, m = 0; for (let i = k; i < n - 1 - k; i++) { if (L.slice(i - k, i + k + 1).some(q => q[4])) continue; m++; if ((L[i + k][1] - 2 * L[i][1] + L[i - k][1]) / (k * dt) ** 2 < lim) c++; } if (m > 10 && c > Math.max(3, m * .03)) return 'Kayıt hızlandırılmış görünüyor.'; }
  hop.sort((a, b) => a - b); if (hop.length > 8 && hop[hop.length >> 1] < 5) return 'Kayıt hızlandırılmış görünüyor.';
  if (bad > 2 + n * .02) return 'Kayıt engellerin içinden geçiyor.'; if (air > 12 && fly / air > .2) return 'Kayıtta havada asılı kalınmış.'; if (done.size < K.length) return 'Bütün kontrol halkalarından geçilmemiş.'; const e = L[n - 1], ef = fw(F, e); if (ef < -4 || ef > 42 || Math.abs(sd(F, e)) > 17 || Math.abs(e[1] - F.y) > F.r + 14) return 'Koşu bitişte bitmiyor.'; if (g.ms < T.len / TP.max * 1000 * .5) return 'Süre imkânsız derecede kısa.'; return '';
}
const inBrushAny = (T, p) => T.br.some(b => inBrush(b, p[0], p[1] + .9, p[2], -.55));
/** Tuşları harekete çevir. ez (Kolay süzülme) açıkken havada A/D basılı değilse baktığın yöne süzülürsün; A/D her zaman elle strafe'tir. */
function wishDir(p, yaw, f, s, ez, jump) {
  const sn = Math.sin(yaw), cs = Math.cos(yaw); p.low = 0; if (!ez || p.ground || s) { const x = -sn * f + cs * s, z = -cs * f - sn * s, l = Math.hypot(x, z); return l > 1 ? [x / l, z / l] : [x, z]; }
  const v = Math.hypot(p.vx, p.vz), tx = v > .3 ? p.vx / v : -sn, tz = v > .3 ? p.vz / v : -cs; if (f < 0) return [tx * .055 * f, tz * .055 * f]; const c = -sn * tx - cs * tz, sd = (-sn * -tz + -cs * tx) * v, on = p.rn && p.rt < .06; if (v < 5.6 && !on) { p.low = f > 0 ? 1 : 0; return f > 0 ? [-sn, -cs] : [0, 0]; }
  if (Math.abs(sd) > .12 || c < 0) { const k = Math.sign(sd) || 1, m = clamp(Math.abs(c < 0 ? v : sd) * .5, .04, on ? .75 : .42); return [-tz * k * m, tx * k * m]; }
  if (f > 0 && jump && !on && v < 13) { p.zz = (p.zz || 0) + 1; const k = p.zz % 2 ? .5 : -.5; return [-tz * k, tx * k]; } return [0, 0];
}

/** Parkura geç (sunucu ve istemci aynı anda çağırabilir). Haritanın kutuları kaldırılır; useMap geri yükler. */
function useTrack(code) { const key = 'trk:' + code; if (key === MAPKEY) return !!TRACK; const t = parseTrack(code); if (!t) return false; MAPKEY = key; TRACK = Object.assign(buildTrack(t), { n: t.n, by: t.by, kind: t.kind, th: t.th, code: t.code }); BOX.length = 0; if (typeof W3 !== 'undefined' && W3) W3.build(); return true; }
const ARP = { g: 19, run: 5.3, acc: 10, air: 110, cap: .7, fr: 6, stop: 2, jump: 6.95, k: 1 }; let _ab = null, _ak = '';
const arenaBrushes = () => { if (_ak !== MAPKEY) { _ak = MAPKEY; _ab = boxBrushes(); } return _ab; };
/** Atölye: yeni parçayı botun gerçekten uçacağı yere koy; olmuyorsa varsayılan yerine */
function autoPiece(P, t, R = Math.random) {
  const d = [t, ...PTYPES[t].d], f = flyTo(P); if (!f || t === 'b') return d; const { p, e } = f, v = Math.hypot(p.vx, p.vz), head = v > 2 ? Math.atan2(-p.vx, -p.vz) : e.ea, hq = clamp(Math.round((head - e.ea) / PI15), -12, 12), h = e.ea + hq * PI15, C = Math.cos(h), S = Math.sin(h), at = k => [p.x + p.vx * k, p.y + p.vy * k - TP.g * k * k / 2, p.z + p.vz * k], put = (q, x, y, z) => { const r = relTo(e, h, x, y, z); q[1] = clamp(r[0], -20, 90); q[2] = clamp(r[1], -50, 50); q[3] = clamp(r[2], -60, 30); q[4] = hq; return q; };
  if (t === 'r') { for (let i = 0; i < 16; i++) { const sd = R() < .5 ? -1 : 1, [X, Y, Z] = at(.55 + R() * .25), D = v > 26 ? -3 : v > 18 ? 2 : 6, tr = i % 3 ? Math.round(1 + R() * 4) * -sd : 0, L = 26 + Math.round(R() * 14), dep = RAMP_H * .34, lat = sd * (dep * RAMP_W / RAMP_H + .45), ld = Math.min(6, v * .22), q = put(['r', 0, 0, 0, 0, L, tr, D, 0], X + S * ld - C * lat, Y + dep + ld * D / L, Z + C * ld + S * lat); if (q[1] > 0 && flyTo([...P, q])) return q; } return d; }
  if (t === 'k' || t === 'f') { const [x, y, z] = at(.16); return put(d, x, y + .4, z); } if (t === 's') { const [x, y, z] = at(v > 12 ? .7 : .5); return put([...d], x, y, z); }
  if (t === 't' || t === 'z' || t === 'p') { const vv = clamp(Math.max(v, 5.6), 5.6, 9), q = [...d]; q[1] = Math.round(vv * .74) + (t === 'p' ? -1 : 0); q[2] = 0; q[3] = 0; if (flyTo([...P, q])) return q; const [x, y, z] = at(.7); const w = put([...d], x, y, z); return flyTo([...P, w]) ? w : d; } return d;
}
const ptime = ms => { ms = Math.max(0, Math.round(ms)); const s = Math.floor(ms / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') + DC + String(Math.floor(ms % 1000 / 10)).padStart(2, '0'); };
/** Parkur kimliği: hazırlar kendi adıyla, diğerleri kodun özetiyle (iki 32 bitlik özet) */
const codeId = code => { let h = 5381, k = 52711; for (const c of code) { const v = c.charCodeAt(0); h = (Math.imul(h, 33) ^ v) >>> 0; k = (Math.imul(k, 31) + v) >>> 0; } return 'x' + h.toString(36) + k.toString(36); }, trackId = code => TRACKS.find(t => t.code === code)?.id || codeId(code);

// Hazır parkurlar (tools/uret.mjs üretir; hepsi insan benzeri oyuncuyla sınandı). d: zorluk 1–4
const TRACKS = [
 { id:  "s1", d:  1, code:  "IMP1.WyJNZWx0ZW0iLCJBbGFib3JhIiwwLDBd.13.AoyeMUol2rtijFQTS1sx5hoJtu4Y89QQwvcMQmGrljjywTi1yxBawJ9mwYuowQu1csQmmjxj0EQTy1qxJZIJlk6YuxQhE1YsM"
 },
 { id:  "s2", d:  2, code:  "IMP1.WyJZYWthbW96IiwiQWxhYm9yYSIsMCwyXQ.19.AoyeMUol17tijFQTzJkxRSQKBk0YoxAQw2bsQnGjljsSgTi1yxxaoKNuwYg04QwvcMQnWDpiqjwULdqxF6AKFazYywgQs1csQmWjxibFQTyxmxlRwJxu4Yq00QuvcsQmmDtjC1SEzVeww"
 },
 { id:  "s3", d:  3, code:  "IMP1.WyJLYXJheWVsIiwiQWxhYm9yYSIsMCwzXQ.23.AoyeMUol2rtijFQTrJoxlqQKRkxYwxEQyubsQmWDpizDQT7hux15wKBa2Yyw0Qw1csQmWjti8TQUC1qxY6wKR0wa9JEQwvdLQo1zZjrBwTbd0x5y4KFayYylEQy1cMQm2jpjzzgUC5uxU6QKF01a0woQwucsQnmDpibESEzViww"
 },
 { id:  "s4", d:  4, code:  "IMP1.WyJLYXPEsXJnYSIsIkFsYWJvcmEiLDAsMV0.28.AoyeMUol2rtijFQTy1kx5iQKJuzY9BQQyvcMQoWzRjkDgUi9sxBaIKJu0Y6xIQyubsQoWDdjBiwU7VyxuKwKBe2YqdEQy0dtQnmzti8UQUytstNhYKpmyY8o4Qw1csQnGjljjjwUi1mxkx4KRo2YnFMQwvcrQplrJjy0AVTdgxxhoKVa1Y6Y4Qw0dtQnm7tjEkQUKxyttaBCdqyYY"
 },
 { id:  "h1", d:  1, code:  "IMP1.WyJTxLHEnyBTdSIsIkFsYWJvcmEiLDEsMV0.24.AoyeMQhGGT1qCMsnbkEZZOmsIwyeMURpk6WojDJ6xRGmTpiiMMni1EYZPGKMwydsIMhJk8YiMMni0EaZOlIIwyerURlk8UgjLJ4tRGWTxiCMsni1EZZPGKMwydsIKhJk8YiMMnjWQZZPmE"
 },
 { id:  "h2", d:  2, code:  "IMP1.WyJEYWxnYWvEsXJhbiIsIkFsYWJvcmEiLDEsMF0.40.AoyeMQhGGTxpiMMnjEEaZOmIIwyerURlk7YojLJ4tTGmTxhsRtlAYojTJ2tDGWTxhqRtlAYozDJ2wgqEmTxiIwyetQRhk9YZjLJ4s0I2ygMURlk8YgjLJ40xGGT1hiMsnjVEaZOmIMwydsIKhJk8YiMMnq1EYZPWIIyyeLQRlk8YojDJ6sxGGT1iiNMnazEZZPFKMwydsIIhJk8YiMMnrDEYZPVoIyyeKQRlk8UqDLJ8wg"
 },
 { id:  "h3", d:  3, code:  "IMP1.WyJLYXlhbMSxayIsIkFsYWJvcmEiLDEsMl0.53.AoyeMQhGGTxhiMsnbDkYZPGGIyydrMRlk8UYjLJ2oxGWTtR2NMnizUjbJ-xRGmTpiDMMnbCCoSZPGIjLJ40xGGT1hmMsnjDYjbKCxRGmTppyMMnrDEaZOlmYyyeMNyNsoLFEYZPWoMwydsIMhJk8YiNMnTEEZZPGGIyydtORpk7YYjLJ4tBGmTpiCMMnrTEbZOnIMwydsIOhJk8YiMMnjTEZZPHIIwyeuORlk7cYjLJ45BGWTxiCMsnjTkaZO2IMwydsIOhJk8YiMsnjUkYZPWJIyydtQRlk8YYjLJ4s5GWTxSCMMnrDQZZPmE"
 },
 { id:  "h4", d:  4, code:  "IMP1.WyJGxLFydMSxbmEgVGHFn2xhcsSxIiwiQWxhYm9yYSIsMSwzXQ.67.AoyeMQhGGTxhCMMnjCkZZPFnIwyeLMRlk8YYjTJ2w5GWTxpiMMnrCMbZPFm5G2T9ijMMnbCCISZPGIjLJ2oxGWTxZCMsnjDEYZPVkIwyesMRlk8aYjDJ64xHGTphjMMnbCDISZPGIjLJ4sjGGTxRsRtlAYojTJ0w7GmTxpuRtk_YojTJ2wxGmTthiMsnjTkZZPGGMwydsIIhJk8YiMsnizkZZPGHIwyerKRlk7YYjLJ40xGGT1hyMsnjTEaZO2EMwydsIOhJk8YiMMnjDkZZPGGIwyetIRlk8YQjDJ6shGWTxhCMsnjCEaZPFlMwydsIOhJk8YiMMnrDEZZPFkIyyeKMRhk9YQjLJ40hGWTxxCMsnjDEZZPGmMwydsIMhJk8YiMsnjDwZZPmE"
 }
];
