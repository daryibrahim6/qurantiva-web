# Audit — landing-page-flow

> Flow utama: homepage `/` — 10 section di `src/app/page.tsx`.
> Sumber revisi: `docs/Briefing Revisi Website (1).pdf` (5 halaman, anotasi atas screenshot site live).
> Status: **AMAN** — revisi dieksekusi + semua gate hijau + Track C sweep selesai (16 Sep 2026).
> Caveat AMAN: verifikasi berbasis automated sweep + inspeksi manual DOM; tidak ada sesi screen-reader/AT nyata (limitasi environment). Flag bisnis Paket IV `/2 bulan` tetap open sampai user konfirmasi.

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

## Track C — sweep penuh (16 Sep 2026, automated + inspeksi DOM)

| Check | Hasil | Bukti |
|---|---|---|
| Keyboard tab order | ✅ 12 stop berurutan: CTA hero → "Lihat sertifikasi pengajar" → 4 tab pricing → "Coba Sekarang" → video+kontrol | real `Tab` press, `document.activeElement` |
| Focus-visible ring | ✅ `:focus-visible` cocok, `outline: 2px solid rgb(255,217,32)` di SEMUA elemen interaktif | computed style per stop |
| ARIA tabs pricing | ✅ `aria-selected` toggle benar, `aria-controls` → `pricing-panel-*`; switch tab render tier benar (60-mnt → Rp300.000, checklist "4x Pertemuan") | DOM live |
| ARIA accordion FAQ | ✅ `aria-expanded` false→true saat klik | DOM live |
| Kontras (11 titik) | ✅ 8.43–16.06:1 — semua ≥ AA, mayoritas AAA (hero h1 16.06, subtext 10.64, strip 9.49, kartu navy desc 8.43, CTA 14.57, dst.) | computed color → composite → luminance; catatan: warna oklch didekati via kanal L (konservatif) |
| Reduced motion | ✅ `MotionConfig reducedMotion="user"` di `layout.tsx` — verified empiris: transform `y:20→none` langsung (diskip), opacity tetap fade 0→1; CSS kill-switch `@media (prefers-reduced-motion)` tetap ada untuk animasi/transisi CSS | sampling computed style normal vs `reduce` emulation |
| Anchor targets | ✅ 10/10 id resolve (`hero..faq`); `id="community"`/`id="certificates"` = false | DOM query |
| Heading hierarchy | ✅ H1 sekali → H2/H3 tanpa skip level | DOM query |
| Alt image | ✅ semua `<img>` punya alt (dekoratif = `""` tepat) | DOM query |
| Dead references | ✅ 0 match: `#certificates`, `#community`, `COMMUNITY`, `Certificates`, `community.tsx` | ripgrep repo-wide |
| Micro-UX feedback | ✅ tab pricing → panel switch terlihat; accordion → expand terlihat; semua aksi non-navigasi ber-feedback visual | inspeksi |
| Video | ✅ 1 `<video controls>` — tab-stop wajar (operable keyboard; 3 stop = elemen + kontrol shadow-DOM) | tab order + source |

**Temuan Track C → FIXED:** `MotionConfig` sebelumnya tidak ada → animasi JS-driven `motion/react` tidak patuh `prefers-reduced-motion` (CSS media hanya mematikan animasi/transisi CSS). Fix: `MotionConfig reducedMotion="user"` membungkus `children` di `src/app/layout.tsx`. Re-verified: tsc+eslint+build+vitest 3/3+e2e 16/16 @3101 hijau.

**Insiden selama sweep (artefak tooling, bukan bug app):** probe awal menunjukkan UI "beku" (`opacity:0`, chunk 500) — root cause: server `next start` lama masih melayani `.next` yang sudah ditimpa build baru (chunk hash mismatch). Setelah server di-restart ke build aktual: 0 respons ≥400, hidrasi normal, kartu visible.

## Catatan tersisa (non-blocker, didokumentasikan)

- Hero desktop 4 baris (clean break setelah nowrap; judul pertanyaan tetap terbaca natural). Kalau mau 3 baris: turunkan `lg:text-7xl` → `lg:text-6xl`.
- Starter (1 sesi) tidak dapat `frequency` — under-price tetap "1x Pertemuan", tanpa item checklist pertemuan (menghindari duplikasi; brief tidak menyebut Starter).
- "Nx Pertemuan" kini ada di checklist DAN implicit di frekuensi (contoh "1x Seminggu") — tidak ada duplikasi literal; under-price menampilkan frekuensi sesuai pola brief.
- Screen-reader/AT nyata (NVDA/JAWS) tidak tersedia di environment ini — yang diverifikasi: struktur ARIA, roles, tab order, focus ring. Sesi AT manual tetap disarankan kalau sempat.
- Vitest warning non-blocking: `vitest.config.ts` ESM vs `configLoader: 'native'` — warning saja, test pass.
- ~~Paket IV 30-mnt `/2 bulan` flag open~~ → **RESOLVED 17 Sep** — user konfirmasi tetap `/2 bulan` per brief literal.
- ~~Trust strip mobile tertutup nav bottom~~ → **FIXED 17 Sep** — `min-h-[calc(100svh-7rem)] sm:min-h-svh` + `pt-16`/`mt-8` mobile; clearance -55px → +101px verified.
