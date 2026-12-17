# STATUS — Qurantiva QA/QC & Flow Tracking

Single source of truth kondisi per flow. Detail temuan ada di `reports/audit/[flow].md`.
Diadopsi dari workflow `archive_workflow/` (16 Sep 2026).

---

## Legenda

- **Scope** — Tahap 0: boundary flow dibekukan (IN/OUT).
- **Audit / Fix / Vitest / E2E / Track C** — tahapan Track A (Audit→Fix→Vitest) → Track C (UI/UX) → E2E.
- **Final**:
  - `AMAN` — semua track yang dibutuhkan selesai di bawah workflow ini, dengan bukti.
  - `CLEAR` — Track A selesai; E2E/Track C belum dibutuhkan/belum jalan.
  - `IN PROGRESS` — ada tahapan berjalan.
  - `ADA ISU` — ada gap/bug OPEN atau butuh keputusan user.
  - `BELUM` — belum mulai.
  - `DISTRIBUTED (...)` — logika hidup di flow lain; status mengikuti parent.

---

## Flow Tracker

| Flow | Tier | Scope | Audit | Fix | Vitest | E2E | Track C | Final | Last Update | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| landing-page-flow | Core | Done | Done | Done | Done | Done | Done | **AMAN** | 2026-09-17 | Revisi Website (1): REV-01..07 FIXED + Track C sweep selesai + hero extrabold + fix trust-strip mobile (clearance +101px verified). Gate terakhir: tsc+eslint+build+vitest 3/3+e2e 16/16. Paket IV `/2 bulan` resolved per brief (keputusan user 17 Sep). Caveat: tanpa sesi AT/screen-reader nyata (limitasi env). Detail: `audit/landing-page-flow.md` |
| registration-flow | Supporting | Done | Done | N/A | Done | Done | Belum | **CLEAR** | 2026-09-16 | Regression gate pasca-revisi: e2e register 4/4 pass di app benar (insiden server-salah terdokumentasi + wa.me intercept). Track C belum pernah → belum AMAN. Detail: `audit/registration-flow.md` |
| static-pages-flow | Distributed | Done | Done | N/A | N/A | N/A | N/A | **DISTRIBUTED (CLEAR)** | 2026-09-16 | /kebijakan-privasi, /syarat-ketentuan, robots, sitemap, OG image. Tercover via landing-page-flow (link/footer) + registration-flow (link di form). Parent verified. Detail: `audit/static-pages-flow.md` |

---

## Catatan

- **Kontrak coverage: 3 flow.** Semua flow di `reports/audit/*.md` wajib muncul di setiap plan re-audit — enforcement via `flow-coverage-tracking.md`.
- Revisi Website (1) hanya menyentuh `landing-page-flow`. `registration-flow` tidak berubah (harga & nama paket tidak berubah → `PAKET_OPTIONS` aman), tapi E2E-nya wajib di-re-run sebagai regression gate setelah revisi.
- Status `CLEAR` registration-flow = berdasarkan test yang sudah ada di repo (bukan klaim baru). Belum pernah Track C.
- **17 Des 2026, tracking Google:** kontainer Google Tag Manager `GTM-M6KGW96B` (isi: konversi Google Ads `AW-18638824927`) dipasang di `src/app/layout.tsx` dengan snippet resmi GTM lewat `next/script` `afterInteractive`, plus `noscript` iframe. Penjaga `e2e/gtm.spec.ts` (merah 4/4 sebelum tag, hijau sesudahnya; hit ke Google dibatalkan). Gate: tsc + eslint + vitest 3/3 + build + e2e 20/20.
  **ADA ISU di luar kode:** aturan konversi `/daftar` di kontainer hanya cocok `qurantiva.online` tanpa www, sedangkan hosting live mengalihkan (308) ke `www.qurantiva.online`. Diuji di build asli: konversi tercatat di `qurantiva.online/daftar` (buka langsung dan lewat navigasi dari beranda), tidak tercatat di `www.qurantiva.online/daftar`. Perbaikan yang dipilih: domain tetap www (sesuai saran resmi Vercel), klien mengubah konversi halaman daftar di Google Ads menjadi "URL berisi" (UI Inggris: "URL contains") `qurantiva.online/daftar`, yang cocok untuk alamat dengan dan tanpa www; sesudah klien publish, cek ulang dengan mengunduh `gtm.js?id=GTM-M6KGW96B` dan memastikan aturannya mencakup `www.qurantiva.online`. Sisa terpisah: canonical, og:url, dan sitemap masih memakai alamat tanpa www, padahal alamat live memakai www.
