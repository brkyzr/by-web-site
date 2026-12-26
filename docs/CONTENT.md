# İçerik şeması

`src/content/{sanat,analist}/{tr,en}.json`. TR ve EN aynı bölüm ve madde `id`'lerini taşımalı (`npm run check` doğrular).

**Bölüm:** `id`, `title`, `nav` (kısa etiket: karo ve üst bar), `items`. İsteğe bağlı: `filters` (kategori kimlikleri; yalnızca kullanılanlar görünür), `orgFilters` (kurum kimlikleri; iki grup VE mantığıyla birlikte süzer, etiketler `ui.json` `orgs`), `layout: "list"` (tarihli olsa da liste), `undatedTitle` (tarihsiz maddelerin başlığı).

**Madde:** `title`, `meta` (görünen dönem/yer/topluluk satırı), `text`. İsteğe bağlı: `id` (sanat'ta zorunlu), `date` (`YYYY` veya `YYYY-MM`; ≥2 tarihli madde varsa bölüm zaman çizelgesi olur), `categories`, `roles` (liste), `links` (`label`, `url`), `photo` + `alt`, `practice` / `training` (beceri satırları), `company`, `end` (bitiş, `YYYY` veya `YYYY-MM`), `ongoing` (sürüyor), `upcoming` (henüz olmadı; `date` şart, tarihi geçince `npm run check` uyarır, kaydı elle güncelleyin), `orgs` (kurum kimlikleri; `orgFilters` olan bölümde zorunlu).

**Sıralama:** tarihli bütün listeler `src/lib/sort.js` kuralını kullanır: yaklaşan (en yakın önce), süren (yeni başlayan önce), biten (`end`, yoksa `date`; yeni → eski). Yalnızca yılı bilinen kayıt, aynı yılın ayı bilinenlerinden sonra gelir.

**Seçilmiş Çalışmalar:** `src/content/curation.json`; sırası elle verilir. `id` (sanat'taki herhangi bir madde), `tags` (`ui.json` `cats`), isteğe bağlı `src` (`src/assets/works/<id>/` altındaki fotoğraf), `pos` (kadraj), `alt` (`{tr, en}`). Kapağı olan çalışmada `src` gerekmez; görseli olmayan çalışma metin kartı olur. **Güncel Sahne** (`ongoing`) ve **Yaklaşan** (`upcoming`) bölümleri kayıtlardan kendiliğinden oluşur.

Tarihsiz maddeler zaman çizelgesinin altında kompakt listede görünür. Rol alanı boş bırakılan kredide rol gösterilmez (uydurma yok).

**Vaka çalışması sayfası:** `src/content/media.json`'da kaydı olan her çalışma için `/{tr,en}/sanat/<id>/` sayfası üretilir (sitemap'e de girer). Sayfanın metni ve bölüm sırası maddenin `case` listesinden gelir (`sanat/{tr,en}.json`, iki dilde aynı blok `id`'leri). Blok alanları: `id`, `title` ve isteğe bağlı `facts` (`label`/`value` listesi; bu blok genel bakıştır, maddenin `roles` alanını ve medya notunu da gösterir), `text` (paragraf listesi), `parts` (`title`/`text` alt başlıkları), `media` (`gallery`, `cues` veya `docs`: media.json'daki o bölümü gösterir). Genel bakış bloğu maddenin diğer `links` bağlantılarını da gösterir (ör. YouTube). Sayfa başlığı maddenin `title`, giriş cümlesi `text` alanıdır. Maddeye sayfa bağlantısını `links` ile ekleyin. Kayıt bir çalışma ya da bir topluluk olabilir. Blokta ayrıca `links` (`label`/`url`) ve `visual: true` (fotoğraflar metnin üstünde) bulunabilir.

**media.json** (anahtar: çalışmanın `id`'si; metin alanları `{tr, en}`): `quality` (isteğe bağlı, AVIF/WebP kalitesi; Drawer Boy'da 85), `cover` (Seçilmiş Çalışmalar'daki görsel, `gallery`'den bir dosya), `note` (görsellerin nasıl üretildiği), `gallery` (`src`, `caption` = sekme adı, `alt`), `cues` (`cue` ör. "Q19", `src`, `label`, `alt`, `note` = cue seçilince görünen kısa açıklama), `docs` (`pdf`: `public/docs/<id>/` altındaki dosya adı; `items`: `src`, `page` = PDF'teki sayfa, `caption`, `alt`). Ayrıca `hero` (başlığın altındaki tam genişlik fotoğraf: `src`, `alt`) ve `figures` (blok `id`'si → satır listesi; her satır bir ya da daha çok `src`/`caption`/`alt`). Tek fotoğraf metnin yanına, birden fazlası altına gelir; web kopyaları 2000 px, JPEG q85. Seçki kartında `curation.json` fotoğrafı `cover`'dan önce gelir.

Medya dosyaları: orijinali `kaynak/medya/<id>/` altına koyun (gitignore'da, değiştirilmez), `media.json`'a dosya adını yazın (`.jpg` render ve fotoğraf, `.png` teknik çizim), `npm run media` çalıştırın. Web kopyası `src/assets/works/<id>/` altına gelir (uzun kenar 2560 px; JPEG q95 4:4:4 ya da PNG; `docs` çizimlerinin beyaz kenarı kırpılır). Eşleştirme uzantısız dosya adıyla yapılır. Var olan kopya yeniden üretilmez; silip tekrar çalıştırın. Cue görselleri aynı kadraj ve boyutta olmalı (`npm run check` boyutları karşılaştırır).

Drawer Boy belgeleri: `kaynak/medya/drawer-boy/docs/extract.swift`, özgün NTS PDF'inden (salt okunur) `public/docs/drawer-boy/drawer-boy-design-documentation.pdf` ve önizleme PNG'lerini üretir. Sayfa 14 (sahne planı), 19 (ışık planı), 7'nin üst yarısı (envanter ve kanal listesi; alttaki SM metni gerçekten silinsin diye rasterleştirilir), 15–18 (cue sheet).

**Belgeler bölümü** (`documents`): her satırın bağlantıları maddenin `links` alanında; `download: true` bağlantıyı indirme yapar. Dosyalar `public/cv/` ve `public/docs/` altında; yeni sürüm aynı dosya adının üzerine yazılır (`npm run check` dosyanın varlığını denetler). Sanat profilinin CV düğmesi `berkay-yazar-cv-editorial.pdf` dosyasıdır. Sanatçı Beyanı: `src/content/artist-statement.json`.

PDF CV: `npm run cv` (Chrome gerekir) yalnızca analist CV'lerini üretir.
