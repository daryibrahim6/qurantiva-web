# Audit — registration-flow

> Flow: `/daftar` → `registration-form.tsx` → `/api/send-email` (Nodemailer) → handoff WhatsApp. Meta Pixel events.

## Scope (frozen 16 Sep 2026)

- IN: halaman `/daftar`, form multi-field (RHF + Zod), paket preselect via `?paket=`, submit → API route → email notifikasi → popup WA, tracking `InitiateCheckout`/`Contact`.
- OUT: konten landing page (landing-page-flow), legal pages.
- Risiko: env `GMAIL_USER`/`GMAIL_APP_PASSWORD` wajib ada; WA popup blocker; validasi input.

## Status: CLEAR (berdasarkan test existing)

Evidence yang sudah ada di repo:
- `e2e/register.spec.ts` — 2 test: submit sukses → "Pendaftaran Berhasil" + popup WA; loading state "Mengirim...".
- `e2e/overflow.spec.ts` — 3 viewport × `/daftar`, zero horizontal overflow.
- `src/lib/utils.test.ts` — `buildWaLink`, `getPackageFullValue` (preselect paket).

Belum pernah Track C (walkthrough visual form) → tidak boleh klaim AMAN.
Revisi Website (1) TIDAK menyentuh flow ini — harga/paket tidak berubah (`PAKET_OPTIONS` tetap valid).
Kewajiban: re-run E2E sebagai regression gate setelah revisi landing selesai.

## Regression gate pasca-revisi (16 Sep 2026): ✅

- `e2e/register.spec.ts` 4/4 pass + `e2e/overflow.spec.ts` 12/12 pass — `PLAYWRIGHT_PORT=3100`.
- **Insiden run-1 (didokumentasikan):** Playwright me-reuse server `consultant-booking` di :3000 → 4 register fail (404 app lain) + 12 overflow pass palsu. Fix: `PLAYWRIGHT_PORT` di config. Pelajaran: selalu pastikan server di port adalah app yang benar (e2e-drift-prevention).
- **Hardening:** `wa.me` navigation di-intercept via `page.context().route` — assertion popup URL tetap verifikasi perilaku app, tanpa dependensi jaringan eksternal.
- `tier.circle` form `/daftar` tetap ada (nilai dipangkas → "Akses Qurantiva Circle"; Starter "Laporan Evaluasi") — konsisten dengan brief di pricing card.
