# Milestone Tracking — Qurantiva

> Tracking milestone project Qurantiva (marketing site).
> Workflow diadopsi dari `archive_workflow/` per 16 Sep 2026.

---

## Milestone 1 — Website Launch — DONE ✅

| Task | Status | Deskripsi |
|---|---|---|
| Landing page v1 | ✅ Done | Hero, Cara Mulai, Metode, Harga, Perbandingan, Keunggulan, Rating, Sertifikasi, Circle, FAQ, CTA |
| Form pendaftaran /daftar | ✅ Done | RHF + Zod → /api/send-email (Nodemailer) → WhatsApp |
| Revisi Website (brief pertama) | ✅ Done | `docs/Briefing Revisi Website.pdf` — paket 30/60 menit, form, UI/UX, SEO (commit 4b8747c, 686c5ca, 877dac5) |
| Testing infra | ✅ Done | Vitest (`utils.test.ts`) + Playwright (`overflow.spec.ts` 6 test, `register.spec.ts` 2 test) |

---

## Milestone 2 — Revisi Website (1) — DONE ✅

| Task | Status | Deskripsi |
|---|---|---|
| Adopsi workflow archive → project ini | ✅ Done | `reports/` + `milestones/` dibuat 16 Sep 2026; rules dibaca dari `archive_workflow/.devin/rules/` |
| Tahap 0+1: Scope + Audit Revisi (1) | ✅ Done | `reports/audit/landing-page-flow.md` — 7 item mapped |
| Keputusan user (Q1–Q4) | ✅ Done | Didelegasikan ("bagusnya aja"): IV /2bln, sertifikasi→sub-blok, CTA naik, tone "kamu" |
| Tahap 2: Eksekusi revisi | ✅ Done | REV-01..07 + fix tooling (archive exclude, PLAYWRIGHT_PORT, wa.me intercept) |
| Tahap 3: Verify | ✅ Done | tsc+eslint+build ✅, vitest 3/3 ✅, e2e 16/16 ✅ @3100 |
| Track C: Visual multi-viewport | ✅ Done | Screenshot 6 viewport + sweep penuh (keyboard/focus-visible, aria, kontras 8.4–16:1, reduced-motion empiris, anchor/heading/alt, micro-UX) → landing-page-flow **AMAN**. Caveat: tanpa sesi AT nyata |

---

## Catatan

- Branch kerja: `main` (project ini commit langsung ke main — berbeda dari KonsulExpert yang pakai `feat/*`).
- Auto-commit di checkpoint logis; TIDAK pernah push tanpa instruksi eksplisit.
