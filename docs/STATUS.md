# Status

- BRIEF tamam, plan onaylandı (2026-10-13).
- Aşama 1-2 (iskelet + içerik yapısı) bitti: Astro, `/{tr,en}/`, `/{tr,en}/{sanat,analist}/`, placeholder içerik, `npm run build` geçiyor.
- Aşama 3 bitti: GitHub `brkyzr/by-web-site` (public), canlı: https://byazar.mr-brkyzr.workers.dev/tr/ (push ile deploy).
- Aşama 4 başladı: 4 JSON (sanat/analist × tr/en) gerçek içerikle dolduruldu (kaynak: kaynak/ klasörü, gitignore'da). E-posta, telefon, referanslar, doğum tarihi YAYINLANMADI. LinkedIn erişilemedi (HTTP 999), PDF export bekleniyor.
- Sıradaki: e-posta kararı, görseller (portfolyo PDF'inden), tasarım, eski sıra: Aşama 4 (gerçek içerik, kullanıcının CV'leri), Aşama 5 (PDF export).
- Tasarım şimdilik minimal (tek CSS bloğu, `src/layouts/Base.astro`).

## İçerik nerede
`src/content/{sanat,analist}/{tr,en}.json` (ad, unvan, hakkında, bölümler/maddeler). UI metinleri: `src/content/ui.json`.

## Landing (2026-10-13)
- Pop-art kaldırıldı. Sakin siyah-beyaz tema, vurgu: sanat bordo (#7a1c2a), analist lacivert (#1f3b63). 5×3 açılış ızgarası (telefonda 3 sütun).
- Tek sayfa: profil seçilince ızgara bölüm kutularına dönüşür, içerik altta açılır, tıklayınca yumuşak kayar. `/tr/sanat/`, `/en/analist/` aynı sayfayı o profil açık gösterir. Kaydırınca üstte ince bölüm barı.
- Zaman çizelgesi: ≥2 tarihli maddesi olan bölümlerde ince çizgi + düğümler, düğüme gelince yanda detay (telefonda altta). Maddelerde `date` alanı (YYYY veya YYYY-MM), yeni → eski sıralanır. Madde `photo` alanı ile fotoğraf alır.
- Kod: `src/components/{Landing,Face,Timeline}.astro`, `src/styles/landing.css`. Fontlar `public/fonts/` (Archivo).
- Gerçek rotalar + Astro sayfa geçişi (ClientRouter): anahtar kutular bağlantı, Geri düğmesi/başlık/paylaşım düzgün, her rota yalnızca kendi profilini yükler. Meta: canonical, hreflang, OG, JSON-LD Person, sitemap.xml, robots.txt. Bölümlerin `id` alanı var (karolar slug ile bağlı, yanlışsa build düşer).
- ATS PDF CV: `npm run cv` → `public/cv/berkay-yazar-cv-analist-{tr,en}.pdf` (yerelde Chrome ile üretilir, commit'lenir; içerik değişince yeniden çalıştır). Profil girişinde ve iletişim bölümünde "PDF CV indir" düğmesi.
- Arama motoru indekslemesi KAPALI (robots.txt Disallow + meta noindex). Açmak için robots.txt içindeki yorumu uygula ve `src/components/Head.astro`'da `noindex = false` yap.
- Sıradaki: gerçek fotoğraflar/showreel (`kaynak/foto/`), "Öne çıkan / Tam krediler" ayrımı, og:image, DESIGN.md + bağımsız yeniden inceleme.

## Yayın (2026-10-14)
- Canlı: https://byazar.mr-brkyzr.workers.dev/tr/ . Cloudflare Git otomatik deploy'u push'lara yanıt vermedi; yayın elle: `npm run build && npx wrangler deploy` (wrangler bu makinede mr.brkyzr hesabıyla girişli, `wrangler.jsonc` repoda: assets ./dist, 404-page).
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
- **Yayın adresi sorunu:** bu makinedeki wrangler girişi "BY DEV" adlı farklı bir Cloudflare hesabına bağlı (yalnızca o hesap görünüyor). `wrangler deploy` orada yeni bir `byazar` Worker'ı oluşturdu: https://byazar.by-dev.workers.dev (güncel sürüm). Eski adres https://byazar.mr-brkyzr.workers.dev kontrol edildiğinde hâlâ eski sürümü veriyordu; push otomatik deploy'u tetiklemedi. Kalıcı adres kararı bekliyor; canonical/hreflang/sitemap (`astro.config.mjs` `site`) hâlâ eski adresi gösteriyor.
- Doğrulanan (by-dev adresinde): 214 dosyanın tümü yerel build ile aynı, 5 cue, 4 sahne görünümü ve 4 çizim, dil geçişi, PDF'ler (`application/pdf`), eski sanat CV adreslerinin yönlendirmesi, 404 sayfası, 390 px'te taşma yok. Analist ve ana sayfa HTML'i önceki sürümle aynı. **Denenmedi:** gerçek telefon, ekran okuyucu, Safari/Firefox.
