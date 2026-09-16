# Audit — static-pages-flow (DISTRIBUTED)

> Flow terdistribusi: `/kebijakan-privasi`, `/syarat-ketentuan`, `robots.ts`, `sitemap.ts`, `opengraph-image.png`, `icon.png`.

## Scope (frozen 16 Sep 2026)

- IN: 2 halaman legal statis + metadata/SEO files.
- OUT: konten landing, form.

## Status: DISTRIBUTED (CLEAR)

Parent flow + bukti coverage:
- `landing-page-flow` — footer meng-link kedua halaman legal (verifikasi saat Track C landing).
- `registration-flow` — form /daftar menautkan kebijakan privasi.

Tidak ada logic unik yang butuh audit tersendiri sekarang. Re-evaluasi kalau:
- konten legal berubah, atau
- sitemap/robots berubah setelah revisi (cek: apakah section baru perlu masuk sitemap — tidak, sitemap level halaman, bukan section).
