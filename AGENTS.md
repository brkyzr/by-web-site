# ByWebSite — Ajan rehberi
Kişisel portfolyo / CV web sitesi.

## Okuma sırası
1. docs/BRIEF.md — sitenin amacı ve kapsamı
2. docs/STATUS.md — güncel durum
3. docs/DECISIONS.md — alınan kararlar

## Kurallar
- Bu proje COSA Ops'tan tamamen bağımsızdır.
- Büyük işlerde önce plan çıkar, onay almadan uygulamaya geçme.
- Herkese açık sayfalara kişisel bilgi (telefon, adres) eklemeden önce sor.
- Kontroller: `npm run check` ve `npm run build`.
- Yayınlamadan önce sahibinin açık onayını al. Yayın: `main`'e push, Cloudflare Workers Builds yayınlar (2026-12-23'te doğrulandı). `wrangler deploy` kullanılmaz: bu makinedeki wrangler girişi başka bir hesaba ait.
- Gösterim tarihleri: `npm run shows:add` (elle) ve `npm run shows:sync` (Biletinial, No Tiyatro); şema `docs/CONTENT.md`.

## İş bitince
- docs/STATUS.md'yi güncelle
- Yeni bir karar alındıysa docs/DECISIONS.md'ye tarihli kısa madde ekle
