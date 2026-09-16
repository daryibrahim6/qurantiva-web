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
| landing-page-flow | Core | Done | Done | Done | Done | Done | Done | **AMAN** | 2026-09-16 | Revisi Website (1): REV-01..07 FIXED + Track C sweep selesai (keyboard/focus-visible, aria tabs+accordion, kontras 8.4–16:1, reduced-motion verified empiris via MotionConfig, 10/10 anchor, heading hierarchy, alt, dead-refs 0). Gate re-verified pasca-MotionConfig: tsc+eslint+build+vitest 3/3+e2e 16/16. Caveat: tanpa sesi AT/screen-reader nyata (limitasi env); flag Paket IV 30-mnt /2 bulan masih open (keputusan bisnis). Detail: `audit/landing-page-flow.md` |
| registration-flow | Supporting | Done | Done | N/A | Done | Done | Belum | **CLEAR** | 2026-09-16 | Regression gate pasca-revisi: e2e register 4/4 pass di app benar (insiden server-salah terdokumentasi + wa.me intercept). Track C belum pernah → belum AMAN. Detail: `audit/registration-flow.md` |
| static-pages-flow | Distributed | Done | Done | N/A | N/A | N/A | N/A | **DISTRIBUTED (CLEAR)** | 2026-09-16 | /kebijakan-privasi, /syarat-ketentuan, robots, sitemap, OG image. Tercover via landing-page-flow (link/footer) + registration-flow (link di form). Parent verified. Detail: `audit/static-pages-flow.md` |

---

## Catatan

- **Kontrak coverage: 3 flow.** Semua flow di `reports/audit/*.md` wajib muncul di setiap plan re-audit — enforcement via `flow-coverage-tracking.md`.
- Revisi Website (1) hanya menyentuh `landing-page-flow`. `registration-flow` tidak berubah (harga & nama paket tidak berubah → `PAKET_OPTIONS` aman), tapi E2E-nya wajib di-re-run sebagai regression gate setelah revisi.
- Status `CLEAR` registration-flow = berdasarkan test yang sudah ada di repo (bukan klaim baru). Belum pernah Track C.
