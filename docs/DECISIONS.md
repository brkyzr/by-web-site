# Kararlar

- 2026-10-13: Astro (statik site). İçerik JSON dosyalarında, güncellemeler AI ajanlarla.
- 2026-10-13: İki profil (`sanat`, `analist`), her biri TR/EN. URL'ler dil önekli: `/tr/sanat/`, `/en/analist/`.
- 2026-10-13: Hosting Cloudflare (Workers statik, deploy GitHub push ile), adres `byazar.mr-brkyzr.workers.dev`, alan adı yok, bütçe sıfır.
- 2026-10-13: Bölümler JSON içinde genel `sections` listesi; profil başına ayrı şablon yok.
- 2026-10-13: Tasarım yönü değişti: sakin siyah-beyaz, sanat bordo / analist lacivert vurgu, 5×3 ızgara, tek sayfa kaydırma, zaman çizelgesi (kullanıcı isteği). Pop-art terk edildi.
- 2026-10-13: Profil seçimi gerçek rota (ClientRouter ile yumuşak geçiş); amaç Geri düğmesi, paylaşım ve SEO. PDF CV yerelde üretilip commit'lenir (Cloudflare build'inde Chrome yok).
- 2026-10-14: Yayın wrangler ile (wrangler.jsonc repoda); Cloudflare Git auto-deploy çalışana kadar elle `wrangler deploy`.
- 2026-10-14: Sanat profilinde Kaktüslü Adam iki ayrı kredi (2021 teknik sorumlu, 2023 oyuncu); "En İyi Oyun Yazarı" ödülü metnin ödülü olarak yapım kayıtlarında. Freelance kredilerinde rol yalnızca doğrulanmışsa yazılır (Bedi Sanat: reji direktörü); rol filtreleri kapalı. Sanat CV'si tek sayfa, yalnızca seçilmiş çalışmalarla.

- 2026-12-16: No Tiyatro ISC Winter Edition katılımcı deneyimi Eğitimler'de; Cappadocia ve Ephesus (II) kamp görevleri Atölye ve Eğitim Çalışmaları'nda gösterilir. Görev ayrıntıları teyit bekler. Paul Hunter eğitim listesinden çıkarıldı.
- 2026-12-16: Güncel çalışma web içeriğine odaklanır. PDF CV üretimi içerik ve portfolyo revizyonundan sonraki aşamada yapılır.
- 2026-12-16: Kırık Pot ders başlangıcı Temmuz 2025, ilk temsil Mayıs 2026; ekip dönemi ve sahne dönemi ayrı. Bedi Sanat kredilerinde ayrı reji direktörü unvanı yerine teyitli teknik ve organizasyon görevleri kullanılır.
- 2026-12-16: Yedi freelance yapımın tümünde ortak teknik/organizasyon görev kapsamı kullanıcı tarafından teyit edildi. Kocasını Pişiren Kadınlar 3 ve 30 Haziran 2026; son temsil 30 Haziran.
- 2026-12-16: Fotoğraflı 5×3 ızgara tasarım yönü tercih edildi; kutu içeriği gözden geçirilecek. Seçilmiş çalışmalar (featured ve bitmiş işler), güncel sahne çalışmaları (works içindeki ongoing işler) ve tüm krediler ayrı görünümlerde, tek içerik listesinden türetilir.
- 2026-12-21: Proje sayfaları `media.json`'dan beslenir (çalışma id'si anahtar; dosya adları, alt metinleri ve TR/EN başlıklar). Çalışma metni `sanat/{tr,en}.json`'da kalır. Yeni bağımlılık yok; görsel işleme Astro'nun `sharp`'ı ile.
- 2026-12-21: Orijinal medya repoya girmez (`kaynak/medya/`, gitignore). Repoya yalnızca 2560 px web kopyaları girer, medya yayın onayından sonra.
- 2026-12-21: Galeri lightbox'sız (tek sütun, tam boy WebP bağlantısı). Cue crossfade'i yalnızca sunum animasyonu; sayfada gerçek cue süresi olmadığı yazılır. Drawer Boy görsellerinin yapay zekâ destekli Blender betikleriyle geliştirildiği sayfada açıkça belirtilir.
- 2026-12-21: Proje sayfaları vaka çalışması bloklarından (`case`) beslenir; projeye özel metin bileşenlere yazılmaz. Sekmeli görüntüleyici (`TabViewer`) ile CueViewer ayrı bileşen kalır (ortak soyutlama yok).
- 2026-12-21: Teknik belgeler yeniden çizilmez; özgün PDF'ten sayfa ayıklanır. Sayfa 7'nin yalnızca üst yarısı (envanter ve kanal listesi) rasterleştirilerek alınır, çünkü kırpılmış PDF sayfası alttaki SM metnini dosyada tutar.
- 2026-12-21: Drawer Boy görselleri için yüksek kalite (master JPEG q95 4:4:4, AVIF/WebP 85): karanlık render'larda gölge detayı korunur, maliyeti birkaç KB.
- 2026-12-21: 16 Aralık içerik yaması (inceleme kopyası) Drawer Boy çalışmasıyla birleştirildi. Drawer Boy featured olarak Seçilmiş Çalışmalar'da (şimdilik 8 iş); nihai seçki diğer proje sayfalarından sonra. Proje sayfasının geri bağlantısı Seçilmiş Çalışmalar'a gider. Commit'te iki çalışma ayrı commit olur.
- 2026-12-23: Sanat CV'leri artık siteden üretilmez; elle hazırlanan İngilizce PDF'ler yayınlanır (Editorial varsayılan). `npm run cv` yalnızca analist CV'lerini üretir. Eski sanat CV adresleri `public/_redirects` ile Editorial CV'ye gider.
- 2026-12-23: CV'lerdeki telefon numarası ve Dijital Portfolyo'nun 11 sayfasının tamamı (öğrenci adları ve fotoğraflar dahil) sahibinin açık onayıyla yayınlandı.
- 2026-12-23: Sanatçı Beyanı sahibinin İngilizce metniyle, değiştirilmeden yayınlanır; TR sayfası metnin İngilizce olduğunu belirtir.
- 2026-12-23: Yayın `main`'e push ile yapılır; elle `wrangler deploy` kullanılmaz (2026-10-14 kararının yerine).
