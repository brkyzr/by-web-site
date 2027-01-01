# Status

- BRIEF tamam, plan onaylandı (2026-10-13).
- Aşama 1-2 (iskelet + içerik yapısı) bitti: Astro, `/{tr,en}/`, `/{tr,en}/{sanat,analist}/`, placeholder içerik, `npm run build` geçiyor.
- Aşama 3 bitti: GitHub `brkyzr/by-web-site` (public), canlı: https://byazar.mr-brkyzr.workers.dev/tr/ (push ile deploy).
- Aşama 4 başladı: 4 JSON (sanat/analist × tr/en) gerçek içerikle dolduruldu (kaynak: kaynak/ klasörü, gitignore'da). E-posta, telefon, referanslar, doğum tarihi YAYINLANMADI. LinkedIn erişilemedi (HTTP 999), PDF export bekleniyor.
- Sıradaki: e-posta kararı, görseller (portfolyo PDF'inden), tasarım, eski sıra: Aşama 4 (gerçek içerik, kullanıcının CV'leri), Aşama 5 (PDF export).
- Tasarım şimdilik minimal (tek CSS bloğu, `src/layouts/Base.astro`). (Eski: bu dosya artık yok; stiller `src/styles/` altında.)

## İçerik nerede
`src/content/{sanat,analist}/{tr,en}.json` (ad, unvan, hakkında, bölümler/maddeler). UI metinleri: `src/content/ui.json`.

## Landing (2026-10-13)
- Pop-art kaldırıldı. Sakin siyah-beyaz tema, vurgu: sanat bordo (#7a1c2a), analist lacivert (#1f3b63). 5×3 açılış ızgarası (telefonda 3 sütun).
- Tek sayfa: profil seçilince ızgara bölüm kutularına dönüşür, içerik altta açılır, tıklayınca yumuşak kayar. `/tr/sanat/`, `/en/analist/` aynı sayfayı o profil açık gösterir. Kaydırınca üstte ince bölüm barı.
- Zaman çizelgesi: ≥2 tarihli maddesi olan bölümlerde ince çizgi + düğümler, düğüme gelince yanda detay (telefonda altta). Maddelerde `date` alanı (YYYY veya YYYY-MM), yeni → eski sıralanır. Madde `photo` alanı ile fotoğraf alır.
- Kod (2027-01-02'den beri): profil sayfaları `src/components/profile/{Shell,Sanat,Analist}.astro` + `src/styles/profile.css`; eski `Landing`, `Face`, `Selected`, `ShowStrip` kaldırıldı. Zaman çizelgesi `Timeline.astro`, ortak stiller `src/styles/landing.css`. Fontlar `public/fonts/` (Archivo).
- Gerçek rotalar + Astro sayfa geçişi (ClientRouter): anahtar kutular bağlantı, Geri düğmesi/başlık/paylaşım düzgün, her rota yalnızca kendi profilini yükler. Meta: canonical, hreflang, OG, JSON-LD Person, sitemap.xml, robots.txt. Bölümlerin `id` alanı var (karolar slug ile bağlı, yanlışsa build düşer).
- ATS PDF CV: `npm run cv` → `public/cv/berkay-yazar-cv-analist-{tr,en}.pdf` (yerelde Chrome ile üretilir, commit'lenir; içerik değişince yeniden çalıştır). Profil girişinde ve iletişim bölümünde "PDF CV indir" düğmesi.
- Arama motoru indekslemesi KAPALI (robots.txt Disallow + meta noindex). Açmak için robots.txt içindeki yorumu uygula ve `src/components/Head.astro`'da `noindex = false` yap.
- Sıradaki: gerçek fotoğraflar/showreel (`kaynak/foto/`), "Öne çıkan / Tam krediler" ayrımı, og:image, DESIGN.md + bağımsız yeniden inceleme.

## Yayın (2026-10-14)
- Canlı: https://byazar.mr-brkyzr.workers.dev/tr/ . Yayın `main`'e push ile (güncel bilgi: Ara yayın sürümü, 2026-12-23). `wrangler.jsonc` repoda: assets ./dist, 404-page.
- Git entegrasyonunu düzeltmek için panelde Settings → Builds: build command `npm run build`, deploy command `npx wrangler deploy`, branch main.

## Tiyatro & Performans içerik revizyonu (2026-10-14)
- Sanat profili yeniden yazıldı: bölümler works, companies, improvisation, production (+ Freelance Teknik Tiyatro alt başlığı), facilitation, training, skills, contact. Ana ekranda etiket "Tiyatro & Performans" / "Theatre & Performance" (iç anahtar ve rota `sanat` aynı).
- Seçilmiş Çalışmalar ve Eğitimler kategori filtreli; yalnızca kullanılan kategoriler görünür. Tarihsiz eğitimler "Diğer Eğitimler" listesinde.
- `npm run check` (JSON eşliği, kimlik, tarih, kategori) eklendi: geçiyor. `docs/CONTENT.md` şemayı anlatır. Eksikler `docs/MISSING.md`.
- PDF CV'ler yeniden üretildi, dördü de 1 sayfa. Sanat CV'si yalnızca seçilmiş çalışmalar + topluluklar, doğaçlama, freelance, atölye, diller (`featured: true` işaretli çalışmalar). İçerik seçimi MISSING'de.

## Sanat profili içerik revizyonu (2026-12-16, inceleme kopyası)

- Cosa (2025 başlangıç, Eylül ekip, Temmuz 2026 eğitmenlik), Sisifos bağı ve Godot finali (Şubat 2026) güncellendi. Ah'lar Ağacı ve Leenane dönemleri ay bazında düzeltildi.
- Erken tiyatro geçmişi, Pato / Dr. Lanyon ve Hyde 2 / Davud karakterleri, Teleport teknik kredisi, teyitli atölye tarihleri ve üç ISC kampı iki dilde eklendi. Winter Edition katılımcı deneyimi; Cappadocia ve Ephesus (II) kamp görevlisi deneyimleri. Paul Hunter çıkarıldı.
- Sanat genel CV'lerinin mevcut tek sayfalık seçkisi yenilendi. Tam eğitim listesi web profilinde yer alıyor; ayrı başvuru CV'leri bekliyor.
- npm run check ve npm run build geçti (8 statik sayfa). Standart Chrome PDF export bu çalışma ortamında SIGABRT verdi. Mevcut CV üreticisinin oluşturduğu HTML'deki aynı metin ve bölüm seçimi Core Text ile PDF'e işlendi; iki dilde tek sayfa, metin ve görsel yerleşim kontrol edildi. Normal geliştirici ortamında sonraki CV düzenlemesinde npm run cv çalıştırılıp sayfa sayısı tekrar doğrulanmalı.
- İnceleme kopyası 46f4037 tabanlı. Asıl checkout'a aktarım ve yayın bekliyor. Güncel açık işler MISSING.md'de.

## Sanat profili ikinci içerik revizyonu (2026-12-16)

- Kaktüslü Adam son temsil Ocak 2024, Godot ortak yapımcı; Aras Kösedağ ve Pelin Sarıkaya kayıtları tarihleriyle güncellendi.
- Cosa yaz eğitiminin içeriği ve Ekim 2026'da başlayan Yolcular Oyun Çıkarma Atölyesi; ISC saha operasyon görevleri; Kırık Pot'un Cosa'dan başlayan gelişimi ve DasDas 5 Eylül performansı iki dilde işlendi. Freelance genel görevleri teknik tiyatro bölümünde belirtildi.
- Kullanıcı kararıyla PDF üretimi sonraki aşamaya ertelendi. Son site içerik değişiklikleri PDF'lere yansıtılmadı. Asıl checkout için site içerik ve doküman yaması hazır; yayın bekliyor.

- Takip revizyonu: Kırık Pot ders ve ilk temsil ayı kesinleşti. Bedi Sanat'ın iki kredisinde ayrı reji direktörü unvanı yerine ışık/ses, realizasyon, dekor ve organizasyon görevleri yer aldı. PDF üretimi erteli.
- Yedi freelance yapımda rol kapsamı eşitlendi; Kocasını Pişiren Kadınlar'ın 3 ve 30 Haziran 2026 tarihleri eklendi. Sisifos'un geçmiş oyunlar belgesinde Ormanlardan Hemen Önceki Gece (2022) saptandı; kişisel görev teyit bekliyor.
- Ormanlardan Hemen Önceki Gece (2022), organizasyon ve teknik destek kullanıcı teyidiyle eklendi. İnceleme kopyasında seçilmiş, sahnede ve tüm çalışmalar görünümleri ayrıldı; 7 seçilmiş, 6 güncel, 20 toplam kredi. Fotoğraflı ızgara tercih edildi; gerçek görseller özel yerel denemede, nihai kutu seçimi açık.

## Proje sayfaları ve medya, 1. aşama (2026-12-21)
- Yeni: `/{tr,en}/sanat/<work-id>/` proje sayfası (`src/pages/[lang]/sanat/[work].astro`), `media.json`'da kaydı olan her çalışma için üretilir. İlk sayfa: The Drawer Boy (bağımsız kavramsal tasarım, sahnelenmedi; NTS giriş değerlendirmesi 2026). "Tasarım" filtresi (Tüm Krediler'de) ve "Proje sayfası" bağlantısı eklendi.
- Galeri (ilk sürüm tek sütundu; v02'de sekmeli `TabViewer.astro`) ve ışık cue görüntüleyici (`CueViewer.astro`: crossfade, ileri/geri, cue listesi, ok tuşları, isteğe bağlı otomatik oynatma, varsayılan kapalı; hareketi azalt ayarında geçiş anlık).
- Medya akışı: orijinaller `kaynak/medya/<work-id>/` (gitignore'da) → `npm run media` → web kopyaları `src/assets/works/<work-id>/` (2560 px JPEG) → build'de AVIF/WebP. Şema: `docs/CONTENT.md`.
- `npm run check` medyayı da denetliyor (dosya var mı, TR/EN alt ve başlık, cue görselleri aynı boyutta mı). `<head>` etiketleri ortak `Head.astro`'da (çıktı öncekiyle aynı).
- Doğrulanan: `npm run check` ve `npm run build` geçiyor (10 sayfa). Tarayıcıda (`npm run preview`, 1400 px ve 500 px) denendi: crossfade kararmadan geçiyor (geri dönüşte de), ok tuşları, otomatik oynatma ve elle seçimle durması, tek görselin ekran okuyucuya açık olması, TR/EN, Tasarım filtresi, ana sayfa ↔ proje sayfası geçişi; konsolda hata yok. **Denenmedi:** gerçek telefon, hareketi azalt ayarı, ekran okuyucu.
- Sıradaki (onay sonrası): video (ffmpeg kurulumu onayı), YouTube, UW 2027 sayfası.

## Drawer Boy vaka çalışması, v02 (2026-12-21)
- Sayfa yedi bölümlü vaka çalışması oldu: Genel Bakış, Dramaturjik Yaklaşım, Sahne Tasarımı, Sahne Görünümleri, Işık Tasarımı, Işık Cue'ları, Teknik Dokümantasyon. Metin ve sıra maddenin `case` listesinde (şema: `docs/CONTENT.md`).
- Sahne Görünümleri: sekmeli görüntüleyici (`TabViewer.astro`; sabit çerçeve, `contain`, tıklayınca tam boy, ok/Home/End ile sekme). Aynı bileşen teknik çizimleri gösterir; tıklayınca PDF'in ilgili sayfası açılır.
- Cue'lar: seçilen cue'nun kısa açıklaması çerçevenin altında güncellenir. Tüm Krediler zaman çizelgesinde Drawer Boy'un görseli artık `01_Scenic_Overview` (yer tutucu kalktı). `featured: true` işaretlendi; PDF CV yeniden üretilmedi.
- Görsel kalitesi: karanlık render'larda gölge detayı kayboluyordu (4 kat parlatılmış karşılaştırma). Master JPEG q95 4:4:4, sunulan AVIF/WebP kalitesi 85 (yalnızca Drawer Boy, `media.json` `quality`). Sunulan render dosyaları toplam 1,2 MB.
- Teknik dokümantasyon: `public/docs/drawer-boy/drawer-boy-design-documentation.pdf` (7 sayfa, 2,6 MB), özgün NTS PDF'inden ayıklandı (özgün dosya değişmedi, sha1 aynı). Telefon, e-posta, SM prompt script, prop listesi ve prova belgeleri yok (PDF metninde arandı).
- Doğrulanan: `npm run check` (yeni kurallar bozuk içerikle denendi), `npm run build`; tarayıcıda (1400 px ve 390 px iframe) TR/EN rotalar, sekmeler ve klavye, sabit çerçeve, cue açıklamaları, otomatik oynatma, PDF bağlantıları (200, application/pdf), kapak görseli. Reduced-motion: kuralın CSS'te olduğu ve uygulandığında geçişin anlık, oynatmanın çalışır olduğu doğrulandı (kural sayfaya enjekte edilerek; işletim sistemi ayarı değiştirilmedi).
- Kamuya açık PDF sahibi tarafından onaylandı (2026-12-21).

## 16 Aralık içeriğiyle birleştirme (2026-12-21)
- İnceleme kopyasındaki `by-web-site-content-update.patch` çalışma kopyasına uygulandı. TR/EN içerik ve tarih düzeltmeleri, freelance görevleri, Kırık Pot ve Godot güncellemeleri, Seçilmiş / Sahnede / Tüm Krediler ayrımı geldi. Çakışmalar (Band, Landing, ui.json, belgeler) iki tarafın da değişikliği korunarak elle çözüldü.
- Seçilmiş Çalışmalar'da 8 iş (Drawer Boy dahil; nihai seçki sonra). Drawer Boy sayfasının geri bağlantısı `#sanat-featured`.
- Bilerek yapılmayanlar: 5×3 fotoğraflı ızgara, PDF CV yeniden üretimi (inceleme kopyasındaki PDF'ler alınmadı), yayın izni olmayan görseller.
- Commit'ler: `9b6e2fd` (içerik), `9628cef` (Drawer Boy).

## Ara yayın sürümü (2026-12-23)
- Eklendi: Belgeler bölümü (Editorial ve Creative Practitioner CV v02, Dijital Portfolyo, Sanatçı Beyanı), `/{tr,en}/sanat/artist-statement/`, Feryat sayfası (`/{tr,en}/sanat/feryat/`: afiş, film karesi, YouTube). Sanat profilindeki CV düğmesi Editorial CV'yi indirir.
- `main` GitHub'a push edildi (`9449c08`).
- **Yayın yolu:** `main`'e push, Cloudflare Git deploy'unu (Workers Builds) tetikliyor; site birkaç dakika içinde https://byazar.mr-brkyzr.workers.dev adresinde güncelleniyor. `wrangler deploy` gerekmiyor ve **kullanılmamalı**: bu makinedeki wrangler girişi "BY DEV" adlı başka bir Cloudflare hesabına ait. 2026-12-23'te yanlışlıkla orada ikinci bir kopya oluştu: https://byazar.by-dev.workers.dev (silinmesi sahibinin kararı).
- Doğrulanan (canlı adreste): HTML, CSS, JS ve PDF'ler yerel build ile aynı; 171 görselin tümü açılıyor (Cloudflare kendi sıkıştırıyor), 5 cue, dil bağlantıları, PDF'ler (`application/pdf`), eski sanat CV adreslerinin yönlendirmesi, 404 sayfası, 390 px'te taşma yok. Analist ve ana sayfa HTML'i önceki sürümle aynı. **Denenmedi:** gerçek telefon, ekran okuyucu, Safari/Firefox.

## V03.1 denetim (2026-12-24)
- `v03` dalı açıldı. Repo, CV v02 / Master Data, medya ve Stitch tasarımları incelendi; fark tablosu, şema önerisi ve aşama planı: `docs/V03.md`. Site kodu ve içeriği değişmedi.
- Plan onaylandı.

## V03.2a ana sayfa prototipi (2026-12-24)
- Yeni `src/components/Home.astro` + `src/styles/home.css`; metinler `ui.json` `homePage`. `Landing.astro` artık yalnızca profil sayfalarını çizer (ana sayfa dalları onaydan sonra temizlenecek). Ekran görüntüleri: `kaynak/v03/prototip/` (yerel).
- Görseller `src/assets/home/`: headshot ve Ester karesi. Yayın onayı 2026-12-26'da verildi.
- COSA OPS kartı, V03.3c ile vaka çalışmasına bağlandı; ekran görüntüsü demo veriyle eklenecek.
- Kontroller: `npm run check`, `npm run build`; headless Chrome'da 1440/1024/768/390, TR/EN: taşma, kırık görsel ve JS hatası yok; klavye sırası, sayfa geçişleri, hareketi azalt ve diğer sayfalar çalışıyor. **Denenmedi:** gerçek telefon, Safari/Firefox, ekran okuyucu.

## V03.2b sanat profili (2026-12-24)
- Seçilmiş Çalışmalar fotoğraflı kartlara döndü (`Selected.astro`, `curation.json`); Sahnede bağımsız; Yaklaşan ayrı bölüm; Tüm Çalışmalar'da kategori ve kurum filtreleri birlikte çalışıyor; tek sıralama kuralı (`src/lib/sort.js`).
- CV Master Data ve Editorial v02 ile senkron. Önce/sonra dökümü yerelde: `kaynak/v03/icerik-degisiklikleri-v03.2b.md`.
- Kontroller: check ve build temiz (14 sayfa); 42 filtre çiftinin hepsi içerikle eşleşiyor; 1440/1024/768/390, TR/EN taşma, kırık görsel ve JS hatası yok; Drawer Boy sayfası değişmedi, Feryat'a yalnızca CV'deki ortak kurgucu rolü eklendi. **Denenmedi:** gerçek telefon, Safari/Firefox, ekran okuyucu.
- Yayın onayı bekleyen yeni görseller: Godot (ceket), Kırık Pot (arkada topluluk üyeleri görünüyor), atölye tahtası, Ah'lar Ağacı kurulumu, headshot, ana sayfadaki Ester karesi.
- Analist CV PDF'leri yeniden üretilmedi; İngilizce PDF'te "Ankara, Turkey" yazıyor, sitede "Türkiye".
- Dizin ızgarasında analist profilindeki dekoratif ikonlar duruyor; sonraki tasarım turunda ele alınacak.

## V03.3a: Godot, Cosa Sahne ve Feryat sayfaları (2026-12-26)
- Yeni sayfalar: `/{tr,en}/sanat/waiting-for-waiting-for-godot/` ve `/{tr,en}/sanat/cosa-sahne/` (`#kirik-pot`, `#dasdas`). Feryat genişletildi. Drawer Boy'un metni ve işaretlemesi aynı.
- Sayfa altyapısı: `media.json`'a `hero` ve `figures`, bloklara `visual` ve `links` eklendi; topluluk kayıtları da sayfa alabilir (şema: `docs/CONTENT.md`).
- Teknik rider PDF'i özgün haliyle yayına hazır: telefon, e-posta ve bağlantı yok; künyedeki adlar afişte de geçiyor.
- Ester performans kaydı için video alanı yok; YouTube bağlantısı gelince eklenecek.

## V03.3b: Pedagojik pratik (2026-12-26)
- Yeni sayfalar: `/{tr,en}/sanat/cosa-sahne-atolyesi/` ve `/{tr,en}/sanat/cosa-sahne-oyun-cikarma/`; birbirlerine ve `cosa-sahne/#pedagogy` bölümüne bağlı. Oyun Çıkarma Atölyesi prömiyeri yapılmamış, süren çalışma olarak yazıldı.
- Güncel Sahne Çalışmaları'na bilet ve Instagram bağlantıları eklendi. Gösterimler bitince bilet bağlantıları kaldırılmalı.
- Godot ışık eskizleri Teknik Dokümantasyon bölümüne taşındı.

## V03.3c: Dijital tiyatro projeleri (2026-12-26)
- Yeni sayfalar: `/{tr,en}/sanat/cosa-ops/` ve `/{tr,en}/sanat/kirik-pot-gise/`. Sanat ve analist profilleri aynı sayfalara bağlanır; ana sayfadaki COSA OPS kartı da artık bağlantılı.
- Mevcut özellikler ile planlananlar ayrı bölümlerde. Görsel yok, yer tutucu da yok; dummy verili ekran görüntüleri gelince eklenecek.
- Rumuz Goncagül kayıtlarına bilet ve Instagram bağlantıları eklendi.
- Analist CV PDF'leri yeniden üretilmedi. `npm run cv` çalıştırılırsa iki yeni proje CV'ye de girer; bu V03.4'te kararlaştırılacak.

## V03 ara yayını (2026-12-26)
- V03.1–V03.3c birlikte `main`'e alındı; yayın Cloudflare'in Git entegrasyonuyla yapılır. Nihai sürüm değil.
- Yayın dışında bırakılan 14 görsel (13'ü sayfalarda, 1'i seçki kartında): diğer oyuncuların tanındığı Godot, Kırık Pot ve DasDas kareleri, ev provası, iki ışık eskizi. Kayıtları ve dosyaları `kaynak/v03/izin-bekleyen/` altında; izin gelince geri eklenir.
- Impeccable taraması (tüm sayfalar, 1280 ve 390 px): tire kullanımı ve dengesiz başlık bulguları giderildi.
- CV ve portfolyo PDF'leri değişmedi. noindex ve robots.txt aynı.
- **Denenmedi:** gerçek telefon, Safari/Firefox, ekran okuyucu.
- Sıradaki: medya izinleri, dummy verili COSA OPS ve gişe ekranları, V03.4 belge revizyonları.

## Link Hub `/links` (2026-12-30, `links` dalı, yayınlanmadı)
- Yeni sayfa `/{tr,en}/links/` (`src/pages/[lang]/links.astro`, `src/styles/links.css`); `/links` → `/tr/links/` (`public/_redirects`). Instagram biyografisi ve QR için: Sahnede (sıradaki gösterim koyu kart, sonra liste), bağlantılar (site, Editorial CV, portfolyo, Instagram, e-posta), küçük takvim (oyun renginde noktalar, "dolu gün" taraması, güne dokununca o günün gösterimleri). Tek sütun, telefon öncelikli.
- Veri: `src/content/shows.json` + `src/lib/shows.js` (şema `docs/CONTENT.md`). Şimdilik tek gerçek kayıt: Rumuz Goncagül (Sıtkı), 9 Ocak 2027 (saat ve mekân yok). Paylaşım önizlemesi için `Head.astro`'ya isteğe bağlı `image` (og:image) eklendi; yalnızca bu sayfa kullanıyor.
- Kontroller: `npm run check` (yeni kurallar bozuk veriyle denendi, altı hatayı da yakaladı), `npm run build`. Örnek verili build'de 360/390/1100 px, TR/EN, güne tıklama, geçen gösterimin gizlenmesi ve gösterim yokken bölümlerin kaybolması (tarih Mart 2027'ye alınarak) görüldü. **Denenmedi:** gerçek telefon, Safari/Firefox, ekran okuyucu, Cloudflare'de `_redirects` kuralı, Instagram/WhatsApp önizlemesi.
- Aynı gün devamı: Lysistrata'nın Elması 24 Ocak 20:00 Farabi Sahnesi (Biletinial etkinlik verisinden) ve ISC Winter Edition (II) 28–31 Ocak, Narköy (`until` + `info`, No Tiyatro sayfasından) eklendi. Salı ve Perşembe "dolu gün" (29 Aralık 2026–30 Haziran 2027; bitiş varsayım).
- Sanat profili Güncel Sahne bölümünün başında elle kaydırılan tarih şeridi (`ShowStrip.astro`, Band'a `top` slotu). Ana sayfada "Tiyatrocu…" satırının altında tek satır "Sıradaki" bağlantısı (`/links`'e gider); ana sayfa ızgarası değişmedi. Geçen tarihleri üç yerde de tarayıcı siler (`prune`, `src/lib/shows.js`).
- Kontroller: check ve build temiz; 390 ve 1280 px'te ana sayfa, şerit ve `/links` (takvim, dolu günler, çok günlü etkinlik) görüldü.
- Bilet sitelerinden tarih çekme denendi: Biletinial etkinlik sayfasında schema.org Event verisi var (Lysistrata), satışta olmayan oyunlarda yok ("Çok Yakında"); Bubilet otomatik isteğe 403 veriyor; No Tiyatro'da Event verisi var. Otomatik çekme yapılmadı.
- Bilinen tekrar: Güncel Sahne kayıtlarındaki bilet bağlantıları maddelerde kalıyor (şerit ve Link Hub da oradan okuyor). Yaklaşan bölümü (`upcoming`) hâlâ yalnızca bayrağa bakıyor; tarihi geçen kayıt ay sonuna kadar görünür.

## Link Hub ikinci tur ve site düzeltmeleri (2026-12-30, `links` dalı, yayınlanmadı)
- Gösterimler: Kırık Pot 17 Ocak 19:30 ve 6 Şubat 19:00 (Fade Stage & Coffee), Lysistrata 24 Ocak, ISC 28–31 Ocak, Yapay Zamanlar 20 Şubat 20:00 ve Heybeden Gerçeküstü Çocuklar 27 Şubat 20:00 (Farabi Sahnesi). 9 Ocak Rumuz Goncagül (Sıtkı) iptal: kayıt `sanat/{tr,en}.json` ve `shows.json`'dan çıkarıldı. Lysistrata Aksi Tiyatro olarak kalıyor (Biletinial organizatörü MasKumpanya yazıyor).
- `/links`'e Cosa Sahne (cosasahne.com) bağlantısı.
- Betikler: `npm run shows:add`, `npm run shows:sync` (`scripts/shows.mjs`). Elle ekleme ve hata durumları; sync canlı sitelerde denendi (silinen Lysistrata satırını Biletinial'den aynen geri ekledi; ISC eşleşti; Domuz ve Rumuz'da veri yok). Ayrıştırıcı ve `lastDay` için `npm run check` içinde öz-denetim.
- Düzeltilen sorunlar: Yaklaşan bölümü tarihi geçince görünmüyor (build dışarıda bırakır, tarayıcı arada geçenleri siler, bölüm ve menü bağlantısı da gizlenir); bütün sayfalarda og:image (600 px kare portre, `Head.astro`); TR/EN dış bağlantıları aynı olmak zorunda (`npm run check`); AGENTS, BRIEF, PRODUCT ve STATUS'taki eski bilgiler düzeltildi; birleşmiş `v03` ve `agents-checks-publish-rule` yerel dalları silindi.
- by-dev kopyası: https://byazar.by-dev.workers.dev/tr/ 2026-12-30'da 404 döndü; panelden silindiği teyit edilmedi.
- Açık bırakılan: noindex/robots (arama motorlarına açma kararı sahibinde), analist EN PDF'teki "Turkey".

## Yayın (2026-12-30)
- `links` dalı (Link Hub, tarih şeridi, Sıradaki satırı, gösterim betikleri, site düzeltmeleri) sahibinin onayıyla `main`'e alındı. Push sahibinin terminalinden (`092cd40`; bu oturumda SSH anahtarı erişilemedi).
- Canlı kontrol (push'tan ~1 dk sonra): `/links` → 302 `/tr/links/`; `/{tr,en}/links/`, ana sayfa, sanat ve analist sayfaları 200; yeni gösterimler, Cosa Sahne bağlantısı, tarih şeridi ve Sıradaki satırı yayında; og:image bütün sayfalarda ve görsel açılıyor (image/jpeg); sitemap'te `links/`; iptal edilen Sıtkı kaydı yok. **Denenmedi:** gerçek telefon, Safari/Firefox, ekran okuyucu, Instagram/WhatsApp önizleme kartı.

## Site denetimi ve yeni profil sayfaları (2026-12-31 – 2027-01-02; `site-audit` worktree'sinde hazırlandı, 2027-01-02'de `main`'e alındı)
- Canlı site sayfa sayfa denetlendi: 28 sayfada kırık iç bağlantı ve kırık görsel yok, 390 px'te taşma yok, konsolda site kaynaklı hata yok. Dış bağlantılar açılıyor (Bubilet otomatik isteğe 403 veriyor).
- Düzeltilenler: kök `/` gerçek 302 (`public/_redirects`) + düzgün yedek sayfa; profil kutusundaki tiyatro açıklaması ana sayfayla aynı; Sanatçı Beyanı açıklaması ve TR notu; ana sayfa JSON-LD'ye Instagram ve LinkedIn; gösterim satırlarında ayırıcı satır başına düşmüyor; DasDas festival bağlantısı; Hacettepe kaydı.
- Yazılım projeleri `/analist/` altına taşındı (`src/components/WorkPage.astro` iki rotanın ortak bileşeni). COSA OPS (4) ve Kırık Pot Gişe (2) ekran görüntüleri "Ekranlar" bölümünde. İzni gelen 14 görsel geri eklendi.
- Önizleme: `/{tr,en}/v2/sanat/` ve `/{tr,en}/v2/analist/` (`src/components/v2/`, `src/styles/v2.css`); bağlantı yok, site haritasında yok. Sanat sayfası 11 bölüm yerine 6, kutulu açılış yerine fotoğraflı giriş, Seçilmiş Çalışmalar elle kaydırılan şerit. Masaüstünde boyu yaklaşık yarıya iniyor (headless Chrome ekran görüntüsüyle ölçüldü).
- Kontroller: `npm run check`, `npm run build` (32 sayfa); headless Chrome'da 1280 px ekran görüntüleri, 390 px'te iframe ölçümüyle taşma yok. **Denenmedi:** gerçek telefon, Safari/Firefox, ekran okuyucu, Cloudflare'de `_redirects` kuralları.

### 2. tur (2026-12-31, aynı dal, commit yok)
- v2 tiyatro: yeni portre (sağda boşluklu), "Sıradaki" yanında Sahnede butonu, giriş altında bölüm bağlantıları, Seçilmiş Çalışmalar yeni sırası (Ah'lar Ağacı çıktı), Sahnede kartlarında `/links` renkleri, tarihi olmayan işlerde bilet bağlantısı, Rumuz Goncagül'de dönemli roller (`phases`), Topluluklar altındaki pratik satırı aynı ızgarada, "Atölyeler ve Eğitimler" başlığı, iki sütun eşit satır, No Tiyatro bağlantıları. Zaman çizelgesindeki fotoğraf kırpma hatası düzeldi.
- v2 analist: portre solda, beceriler/sertifikalar/ödüller özetin altında küçük, projeler karuselde (2 yeni proje), deneyim ve eğitim iki sütun.
- Proje sayfaları: tek şablon (`WorkPage.astro`): kapak üstünde başlık, afişli künye, adımlar + fotoğraf karuseli (Godot), teknik dokümanda ışık eskizleri sekmede; 16 oyun için standart sayfa; yazılım projeleri sıkı düzende. Bütün uzun sayfalarda "başa dön" butonu.
- Sitedeki uzun tireler kısa çizgi oldu; "Palyaço" eğitimi "Clown".
- Kontroller: `npm run check`, `npm run build` (64 sayfa), headless Chrome ekran görüntüleri (1400 px), Astro araç çubuğu denetimi.

### 3. tur (2027-01-02, aynı dal, commit yok)
- Ana sayfa: "Öne çıkan çalışma" kutusu Seçilmiş Çalışmalar listesinden (`curation.json`) beslenir, 6 sn'de bir döner; üzerine gelince ya da odaklanınca bekler, durdur butonu var, azaltılmış hareket tercihinde dönmez.
- `/links`: Yapay Zamanlar'da "Bilet yakında" (`shows.json` `"ticket": false`); CV ve portfolyo yan yana iki buton.
- v2 tiyatro: giriş altındaki çizgi ve tekrar eden "İletişim" bağlantısı kalktı; Sahnede giriş metni tam satır; kartlarda önce "Sıradaki: tarih", altında bilet bağlantısı (işteki adıyla, ör. "Bilet (Bubilet)"), bilet yoksa "Bilet yakında"; topluluk metinleri yenilendi (canlı sayfada da geçerli); teknik pratik metni tam genişlik.
- v2 analist: üç sütun, üstleri hizalı: büyük portre · ad ve özet · beceriler, sertifikalar, ödüller; çizgi kalktı.
- Proje sayfaları: Teknik Dokümantasyon metni tam genişlik.
- Kontroller: `npm run check`, `npm run build` (64 sayfa, uyarı yok; sandbox worktree'ye yazmadığı için kopyada), bağlantı denetimi, T3 önizlemede 1400 px görüntü ve 390 px taşma kontrolü.

### Yayına alma (2027-01-02)
- Sahibi onayladı: v2 tasarımı gerçek adreslere taşındı (`/{tr,en}/{sanat,analist}/`), `/v2/` rotaları ve önizleme bandı kalktı. Eski profil sayfasının bağlantı hedefleri yenilendi (`#v-selected`, `#v-projects`, `#v-contact`).
- Impeccable bulguları: karuseldeki kartlar kaydırma alanının kenarına yapışıktı (artık 8 px içeride, başlıkla aynı hizada); ekran görüntüsü yer tutucusundaki çizgili desen düz zemin oldu.
- Değişiklikler worktree'den `main` çalışma kopyasına aktarıldı (sandbox worktree'ye yazmıyordu). Kontroller: `npm run check`, `npm run build` (60 sayfa, uyarı yok), bağlantı denetimi (kırık yok, site haritasında 58 adres), yerel önizlemede `/tr/sanat/` ve `/en/analist/`. **Denenmedi:** gerçek telefon, Safari/Firefox, ekran okuyucu.
