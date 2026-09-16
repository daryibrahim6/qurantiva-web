# Struktur Folder `reports/` — Qurantiva

Single source of truth untuk status, audit, dan test project Qurantiva.
Struktur mengikuti workflow dari `archive_workflow/` (KonsulExpert) yang
diadaptasi proporsional untuk project marketing site ini.

## Root (governance docs, di-track)

- `readme.md` — file ini.
- `status.md` — status akhir semua flow (Scope, Audit, Fix, Vitest, E2E, Track C, Final).
- `master-reference.md` — index rules, flow, file patokan.
- `flow-coverage-matrix.md` — matrix flow → status, prioritas, next action.

## Subfolder

| Folder | Isi |
|---|---|
| `audit/` | Audit & gap analysis per flow (`audit/{flow-name}.md`). 3 flow: 1 core, 1 supporting, 1 distributed. |
| `test-scenarios/` | Skenario test per flow. |
| `test-results/` | Hasil eksekusi test per flow. |
| `screenshots/` | Evidence UI/UX walkthrough (jangan commit file besar tanpa perlu). |

## Aturan yang dipakai

Rules workflow aktif dibaca dari `archive_workflow/.devin/rules/` dan
`archive_workflow/AGENTS.md` (routing table + 12 project rules + self-report
checkpoint). Rules yang relevan untuk project ini:

- `quality-radar.md` (K1–K30) — always-on defect detection.
- `ponytail.md` — minimal diff, root cause, kritik instruksi jujur.
- `pre-flight-checklist.md` — baca milestones + status sebelum task.
- `flow-registry-and-status.md` — vocabulary status + auto-sync laporan.
- `flow-coverage-tracking.md` — semua flow di `audit/` wajib masuk plan.
- `qa-qc-workflow-and-status-tracking.md` — Track A/B/C, blind spots, standar assertion.
- `ui-ux-deep-audit.md` — pattern coverage matrix untuk Track C.
- `design-taste.md` — anti-slop, scope-nya PAS untuk project ini (landing page).
- `e2e-drift-prevention.md` + `e2e-investigation-no-loop.md` — disiplin Playwright.
- `git-auto-commit-strategy.md` — commit di checkpoint logis, push hanya jika diminta.
- `.windsurf/rules/` — rules teknis project (Tailwind v4, RSC, kebab-case, dsb).

Rules archive yang TIDAK dipakai di project ini (tidak ada domain-nya):

- DB/Prisma/seed policy (`db-policy-consultant-dev`, bagian DB di e2e rules)
- Auth/session/Socket.IO/TanStack Query patterns (project ini tanpa auth & tanpa dashboard)
- `feature-architecture.md` / `lib-architecture.md` — struktur `/features/<nama>`;
  project ini pakai `src/components/sections` + `src/lib` (dokumentasikan, jangan migrasi tanpa instruksi)
- Payment/webhook/cron/disbursement sections

## Cara Mulai

`readme.md` → `master-reference.md` → `status.md` → `audit/landing-page-flow.md`.
