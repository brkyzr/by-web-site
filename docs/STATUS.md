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
- ATS PDF CV: `npm run cv` → `public/cv/berkay-yazar-cv-{sanat,analist}-{tr,en}.pdf` (yerelde Chrome ile üretilir, commit'lenir; içerik değişince yeniden çalıştır). Profil girişinde ve iletişim bölümünde "PDF CV indir" düğmesi.
- Arama motoru indekslemesi KAPALI (robots.txt Disallow + meta noindex). Açmak için robots.txt içindeki yorumu uygula ve Landing.astro'da `noindex = false` yap.
- Sıradaki: gerçek fotoğraflar/showreel (`kaynak/foto/`), "Öne çıkan / Tam krediler" ayrımı, og:image, DESIGN.md + bağımsız yeniden inceleme.

## Yayın (2026-10-14)
- Canlı: https://byazar.mr-brkyzr.workers.dev/tr/ . Cloudflare Git otomatik deploy'u push'lara yanıt vermedi; yayın elle: `npm run build && npx wrangler deploy` (wrangler bu makinede mr.brkyzr hesabıyla girişli, `wrangler.jsonc` repoda: assets ./dist, 404-page).
- Git entegrasyonunu düzeltmek için panelde Settings → Builds: build command `npm run build`, deploy command `npx wrangler deploy`, branch main.

## Tiyatro & Performans içerik revizyonu (2026-10-14)
- Sanat profili yeniden yazıldı: bölümler works, companies, improvisation, production (+ Freelance Teknik Tiyatro alt başlığı), facilitation, training, skills, contact. Ana ekranda etiket "Tiyatro & Performans" / "Theatre & Performance" (iç anahtar ve rota `sanat` aynı).
- Seçilmiş Çalışmalar ve Eğitimler kategori filtreli; yalnızca kullanılan kategoriler görünür. Tarihsiz eğitimler "Diğer Eğitimler" listesinde.
- `npm run check` (JSON eşliği, kimlik, tarih, kategori) eklendi: geçiyor. `docs/CONTENT.md` şemayı anlatır. Eksikler `docs/MISSING.md`.
- PDF CV'ler yeniden üretildi, dördü de 1 sayfa. Sanat CV'si yalnızca seçilmiş çalışmalar + topluluklar, doğaçlama, freelance, atölye, diller (`featured: true` işaretli çalışmalar). İçerik seçimi MISSING'de.
- Henüz push/yayın yapılmadı.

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
