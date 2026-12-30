# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack
Astro (statik), Cloudflare Workers/Pages, JSON içerik. Bütçe sıfır, yeni bağımlılık eklenmez.

## Users
- Sanat profili: yönetmenler, tiyatrolar, festival/prodüksiyon seçicileri (TR ve uluslararası).
- Analist profili: işe alımcılar, teknik yöneticiler (TR ve yurt dışı).
- Her ikisi de başvuru bağlamında siteye gelir; link başvuruya eklenir.

## Product Purpose
Berkay Yazar'ın kişisel vitrini: tiyatro (oyuncu / ortak üretim) ve iş analistliği için ayrı CV + portfolyo. İkincil: freelance iş. Blog yok. Başarı: ziyaretçi doğru profile saniyeler içinde ulaşır ve CV'yi indirir.

## Positioning
Tek kişi, iki ayrı meslek, tek site: sahne ve sistem. (Çıkarım, kullanıcı onayı bekliyor.)

## Operating Context
- Dil: TR + EN, iki profilde de.
- İçerik güncellemeleri AI ajanlarla, kaynaklar `kaynak/` klasöründe (gitignore'da).
- Mevcut: kronolojik zaman çizelgesi, ATS uyumlu analist PDF CV'si (`npm run cv`), elle hazırlanan sanat CV'leri, `/links` bağlantı sayfası (gösterim tarihleri `src/content/shows.json`).

## Capabilities and Constraints
- Adres, referans e-postaları, doğum tarihi yayınlanmaz. Telefon yalnızca CV PDF'lerinde (sahibinin onayıyla, 2026-12-23), sayfalarda yok. Yayınlanan e-posta: yazar.berkay98@gmail.com.
- Gerçek fotoğraflar `src/assets/` altında; orijinaller `kaynak/medya/` (gitignore'da). Yayın izni bekleyenler `kaynak/v03/izin-bekleyen/` altında.
- Başkalarının yüzü içeren fotoğraflar için yayın izni kullanıcı kararı.

## Brand Commitments
Sakin siyah-beyaz zemin, Archivo yazı tipi; sanat bordo (#7a1c2a), analist lacivert (#1f3b63) vurgu. Ana sayfa Concept A (2026-12-24), profil sayfaları 5×3 ızgara. Pop-art yönü 2026-10-13'te bırakıldı (`docs/DECISIONS.md`).

## Evidence on Hand
Gerçek içerik: src/content/*. Fotoğraf ve tarih uydurulmaz; bilinmeyen alan boş kalır.

## Product Principles
1. Doğru profile saniyeler içinde ulaşmak.
2. İçerik dosyada, tasarım kodda; ajanlar içeriği güvenle güncelleyebilmeli.
3. Sıfır maliyet, sıfır bakım.
4. Kişisel bilgi yayınlamadan önce sorulur.

## Accessibility & Inclusion
Klavye ile gezilebilir, görünür odak, yeterli kontrast, hareketi azalt ayarına saygı.
