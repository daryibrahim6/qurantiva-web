# Test Results — landing-page-flow

> Eksekusi Tahap 3 Revisi Website (1) — 16 Sep 2026, port 3100 (app Qurantiva yang benar).

## Gate

| Gate | Command | Hasil |
|---|---|---|
| Typecheck | `npx tsc --noEmit` | ✅ clean |
| Lint | `npx eslint src` | ✅ clean |
| Build | `npm run build` | ✅ pass — 11 routes, / static |
| Unit | `npx vitest run` | ✅ 3/3 (`src/lib/utils.test.ts`) |
| E2E | `PLAYWRIGHT_PORT=3100 npx playwright test` | ✅ **16/16** (overflow 12 + register 4) |
| Track C revisi | screenshot 6 viewport | ✅ semua section direvisi verified — `reports/screenshots/` |

## Catatan eksekusi

- **Run pertama invalid total** — Playwright me-reuse server `consultant-booking` di :3000 (bukan app ini): 4 register fail (404), 12 overflow pass palsu. Semua hasil run-1 dianggap tidak ada.
- Run-2 @3100: 15/16 — 1 fail flake `wa.me` external navigation → di-intercept (deterministik), targeted re-run 4/4, lalu full suite 16/16 hijau.
- LP-01..LP-07 (skenario di `test-scenarios/landing-page-flow.md`) verified via DOM + screenshot:
  - h1/subtext/CTA/strip hero sesuai; "Al-Qur'an?" tidak terpotong (`white-space: nowrap` verified computed).
  - Urutan DOM `alur-belajar(7826) → cta(8864) → faq(9348)` — CTA di atas FAQ.
  - Checklist paket: "4x/6x/8x/12x Pertemuan" item pertama; "Akses Qurantiva Circle" tanpa "(N Bulan)"; frekuensi "1x/1-2x Seminggu" di bawah harga; Paket IV 30-mnt "/ 2 bulan" (flag revertible).
  - `#sertifikasi` (sub-blok) + `#alur-belajar` anchor valid; nav "Alur Belajar" sinkron (NAV_LINKS + NAV_ITEMS).
  - Tidak ada `id="community"` / section Qurantiva Circle di DOM.

## Screenshot evidence (15 file, ~3.1MB)

`reports/screenshots/` — hero/methods/alur-belajar/how-it-works/pricing/cta/faq di desktop-1440, laptop-1024, mobile-375.

---

## Re-verifikasi pasca-edit user + Track C sweep (16 Sep 2026, sesi 2)

**Trigger:** user menambah `circle:` ke semua tier di `constants.ts` (10 tier, verified 10× tepat, tanpa duplikat key); ditambah fix `MotionConfig` dari temuan Track C.

| Gate | Hasil |
|---|---|
| `npx tsc --noEmit` | ✅ clean |
| `npx eslint src` | ✅ clean |
| `npm run build` | ✅ pass — 11 routes |
| `npx vitest run` | ✅ 3/3 |
| `PLAYWRIGHT_PORT=3101 npx playwright test` | ✅ **16/16** (overflow 12 + register 4) — build dengan MotionConfig |

**Track C sweep (automated + inspeksi DOM, app live @3100):**

- Keyboard: 12 tab-stop berurutan; `:focus-visible` → `outline: 2px solid rgb(255,217,32)` di semua elemen interaktif (CTA, tabs, links, video).
- ARIA: tabs `aria-selected`/`aria-controls` benar + switch render tier benar; accordion `aria-expanded` toggle benar.
- Kontras 11 titik: 8.43–16.06:1 (semua ≥ AA). Catatan metode: warna `oklch()` dihitung via aproksimasi kanal L — konservatif, hasil tetap tinggi.
- Reduced motion: `MotionConfig reducedMotion="user"` verified empiris — transform `matrix(y:20)` → `none` langsung di mode `reduce`, opacity tetap fade; `document.getAnimations()` = 0.
- Struktur: 10/10 anchor resolve; H1→H2/H3 tanpa skip; semua img beral-t; `id="community"`/`id="certificates"` tidak ada di DOM; 0 referensi basi repo-wide.
- Micro-UX: semua aksi non-navigasi (tabs, accordion) menghasilkan feedback visual.

**Insiden tooling (terdokumentasi, bukan bug app):** probe sempat menunjukkan UI beku + 2 chunk JS 500 — penyebab: `next start` lama (PID 18972) melayani `.next` yang sudah ditimpa rebuild → chunk mismatch. Diperbaiki dengan kill PID + restart; setelah itu 0 respons ≥400, hidrasi hidup. Pelajaran: kill proses port via `taskkill //F //PID` di Git Bash (single `/` termangle jadi path).

---

## Perubahan visual hero (17 Sep 2026, sesi 3)

**Trigger:** user — "slogan hero kurang bold". Keputusan: copy TIDAK diubah (pertanyaan brief dipertahankan), hanya berat visual.

- Perubahan: `h1` hero `font-bold` → `font-extrabold` + `tracking-tight` (`hero.tsx`). Satu-satunya file berubah.
- Verifikasi DOM: `font-weight: 800`, `letter-spacing: -1.2px` (mobile) / `-1.8px` (desktop); span nowrap "Al-Qur'an?" = 258px di dalam h1 288px @320 — tidak overflow; `scrollWidth` body bersih di 320/375/1440.
- Screenshot: `reports/screenshots/hero-bold-{320,375,1440}.png`.
- Gate: tsc ✅ eslint ✅ build ✅ e2e **16/16** @3101 ✅.
- Catatan visual minor (pre-existing, bukan dari perubahan ini): di mobile 375 trust strip hero sebagian tertutup nav bottom fixed — sudah ada sebelumnya, tidak diubah karena di luar scope "ganti 1 aja". **→ FIXED di sesi 4 (lihat bawah).**

---

## Sesi 4 — penutupan catatan tersisa (17 Sep 2026)

**Fix 1 — trust strip mobile ketutup nav bottom (pre-existing nit → FIXED):**

- Root cause: hero `min-h-svh justify-center` — section content-driven lebih tinggi dari viewport; strip (elemen terakhir) mendarat di zona nav bottom fixed (`bottom-4` + ~76px). Padding ekstra terserap centering (dicoba `pb-32` → clearance tetap -55px).
- Fix final: `min-h-[calc(100svh-7rem)] sm:min-h-svh` di section (reserve footprint nav) + `pt-28→pt-16` mobile saja (nav atas tidak ada di mobile — `hidden sm:block`) + strip `mt-12→mt-8` mobile saja.
- Verifikasi DOM @375×740: `stripBottom=535`, `navTop=636` → **clearance +101px** (sebelumnya -55px). Screenshot `reports/screenshots/hero-strip-fix-375.png` — kedua baris strip terbaca penuh.
- Desktop/tablet tidak berubah (semua perubahan di-scoped `<sm`/`sm:`).

**Keputusan 2 — Paket IV 30-mnt `/2 bulan` FINAL** — user memilih tetap `/2 bulan` mengikuti brief (1) literal (17 Sep). Tidak ada perubahan kode; flag laporan ditutup.

**Gate sesi 4:** `tsc` ✅ · `eslint` ✅ · `build` ✅ · `e2e` 16/16 ✅ @3101.
