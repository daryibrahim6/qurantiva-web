# Audit — landing-page-flow

> Flow utama: homepage `/` — 10 section di `src/app/page.tsx`.
> Sumber revisi: `docs/Briefing Revisi Website (1).pdf` (5 halaman, anotasi atas screenshot site live).
> Status: **CLEAR** — revisi dieksekusi + semua gate hijau (16 Sep 2026). Track C penuh (keyboard/SR/reduced-motion sweep) belum pernah formal jalan → belum AMAN.

## Scope (Tahap 0 — frozen 16 Sep 2026)

**User story:** pengunjung (calon peserta ngaji) membaca landing page → paham penawaran → klik CTA → masuk `/daftar` atau WA.

**IN scope (7 item revisi):** hero copy, judul section Cara Mulai, section Metode→Standar, checklist harga paket, section Sertifikasi→Alur Belajar, hapus Qurantiva Circle, posisi CTA.

**OUT of scope:** `/daftar` + form + `/api/send-email`, legal pages, robots/sitemap, harga/nama paket (PAKET_OPTIONS tidak berubah), footer.

**Risiko terbesar:** copy salah tulis, anchor nav menggantung, info paket salah — semua dimitigasi (lihat hasil).

---

## Tahap 1–2 — Hasil eksekusi (16 Sep 2026)

| ID | Item Brief | Implementasi | Bukti | Status |
|---|---|---|---|---|
| REV-01 | Hero → headline + subtext + CTA + strip baru | `hero.tsx` — h1 "Sudah lama ingin kembali belajar Al-Qur'an?" (aksen kuning + `whitespace-nowrap` anti potong-tengah-kata), subtext adaptasi "kamu", CTA "Mulai Belajar", strip teks "Privat 1-on-1 · Mentor Tersertifikasi · Jadwal Fleksibel" | `hero-desktop-1440.png`, `hero-mobile-375.png` | FIXED |
| REV-02 | "Cara mulai" → "Kami Tau Anda Sibuk" + sub | `how-it-works.tsx` — "Kami tahu kamu sibuk" + "Cuma butuh 1 menit untuk mulai." (keputusan Q4: ejaan dikoreksi + tone "kamu") | `how-it-works-*.png` | FIXED |
| REV-03 | "Standar dalam Setiap Proses Belajar" + 5 item | `methods.tsx` + `METHODS` — featured card = 01 Metode Ummi (desc brief + link "Lihat sertifikasi pengajar" → `#sertifikasi`), kartu 02–05 sesuai brief; nomor 01–05 konsisten; ikon baru (UserCheck/ChartLine/Users/Clock) | `methods-*.png` | FIXED |
| REV-04 | "Sertifikasi > Alur belajar" | `alur-belajar.tsx` (baru) — h2 "Alur belajar kamu di Qurantiva", sub, 4 step 01–04 (layout open bernomor, beda dari kartu how-it-works); **konten sertifikasi DIPINDAH** jadi sub-blok `id="sertifikasi"` (keputusan Q2: ganti + pindah — brief sendiri minta link sertifikasi tetap ada); nav → "Alur Belajar" (`NAV_LINKS` + `NAV_ITEMS`, ikon Route) | `alur-belajar-*.png` | FIXED |
| REV-05 | Checklist "Nx Pertemuan" + potong "(N Bulan)" | `pricing.tsx` + `PRICING` — tier baru `frequency` ("1x/1-2x Seminggu") tampil di bawah harga; `meetings` pindah ke item checklist pertama (render saat `frequency` ada); teks circle dipangkas → `circle: "Akses Qurantiva Circle"` (dipakai form `/daftar` — bukan dead data); feature checklist render `feature.text` + narrowing `"gift" in feature` | `pricing-*.png` | FIXED |
| REV-06 | Hapus section Qurantiva Circle | `community.tsx` dihapus, `COMMUNITY` dihapus, `<Community />` dicabut dari `page.tsx`, `"#community"` dicabut dari `DARK_SELECTORS` navbar. Konsep Circle tetap hidup (checklist paket, item 04 Standar, FEATURES, COMPARISON, FAQ) | e2e overflow pass | FIXED |
| REV-07 | CTA "Mulai ngaji minggu ini" di atas FAQ | `page.tsx` — urutan `AlurBelajar → Cta → Faq` (keputusan Q3: hapus + CTA naik). Verifikasi DOM: top 7826 → 8864 → 9348 | `cta-desktop-1440.png`, `faq-desktop-1440.png` | FIXED |

## Keputusan yang diambil (didelegasikan user, "bagusnya aja gmn")

- **Q1 Paket IV 30-mnt → `/ 2 bulan`** — mengikuti brief literal ("IKUTIN REVISI"). ⚠️ **FLAG: commit `877dac5` sebelumnya sengaja memperbaiki label ke `/3 bulan`.** Kalau bisnis tetap 3 bulan, revert 1 baris di `constants.ts` (tier Paket IV 30-mnt `period`). 60-mnt IV tetap `/3 bulan` (brief tidak menyebut; konservatif — flag juga).
- **Q2 → ganti + pindah:** section jadi Alur Belajar; sertifikasi jadi sub-blok `id="sertifikasi"` supaya link "Lihat sertifikasi pengajar" (brief item 01) tetap punya target. Nav label → "Alur Belajar".
- **Q3 → CTA di atas FAQ:** mengikuti alternatif yang di-sketch brief (CTA lebih awal di scroll depth).
- **Q4 → adaptasi tone "kamu" + koreksi ejaan:** "Kami tahu kamu sibuk", "Cuma butuh 1 menit untuk mulai", "Alur belajar kamu", "perkembanganmu", "belajarmu", "hingga kamu". Typo brief ("Tau", "Cuman", "masing masing", "Al Qur'an") dikoreksi; "1 on 1" → "1-on-1" konsisten site.

## Temuan & fix tambahan di luar brief (dari audit, bukan ngasal)

1. **`archive_workflow/` merusak gate project** — `tsconfig.json` include `**/*.ts` menyapu ~30 error TS dari kode arsip (pg/bcryptjs/prisma tidak terinstall); akan menggagalkan `npm run build`. FIX: `"archive_workflow"` di-exclude dari tsconfig + eslint `globalIgnores`.
2. **E2E false-fail/false-pass: server salah.** `localhost:3000` diduduki `consultant-booking` (server dev user); `reuseExistingServer` memakai server itu → 4 register test timeout (404 KonsulExpert) dan 12 overflow pass palsu. FIX: `playwright.config.ts` pakai `PLAYWRIGHT_PORT` (default 3000); run valid di port 3100.
3. **register.spec.ts flaky external dependency** — popup `wa.me` dinavigasi sungguhan → `chrome-error://` saat jaringan eksternal gagal. FIX: `page.context().route("**/wa.me/**")` intercept (selaras pola `/api/send-email` yang sudah di-intercept). Assertion tetap memverifikasi URL yang dibuka app.
4. **README tagline basi** — "Ngaji Anywhere, Anytime, Anyone." → headline baru.

## Gate & hasil (Tahap 3)

- `npx tsc --noEmit` ✅ clean (setelah exclude archive + narrowing fix)
- `npx eslint src` ✅ clean
- `npm run build` ✅ pass (11 routes, static)
- `npx vitest run` ✅ 3/3 (`utils.test.ts`)
- `npx playwright test` ✅ **16/16** (`PLAYWRIGHT_PORT=3100`, app benar): overflow 12/12 + register 4/4
- Track C revisi ✅ screenshot 6 viewport (320/375/440/768/1024/1440) semua section direvisi — evidence di `reports/screenshots/`

## Catatan tersisa (non-blocker, didokumentasikan)

- Hero desktop 4 baris (clean break setelah nowrap; judul pertanyaan tetap terbaca natural). Kalau mau 3 baris: turunkan `lg:text-7xl` → `lg:text-6xl`.
- Starter (1 sesi) tidak dapat `frequency` — under-price tetap "1x Pertemuan", tanpa item checklist pertemuan (menghindari duplikasi; brief tidak menyebut Starter).
- "Nx Pertemuan" kini ada di checklist DAN implicit di frekuensi (contoh "1x Seminggu") — tidak ada duplikasi literal; under-price menampilkan frekuensi sesuai pola brief.
- Track C penuh (keyboard nav, screen reader, reduced-motion, semua interactive states) belum pernah formal — jadwalkan sebelum klaim AMAN.
