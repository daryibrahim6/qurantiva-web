# MASTER PATOKAN — Qurantiva

> Single entry point untuk rules, flows, dan execution guide. Adapted dari
> `archive_workflow/reports/master-reference.md` (KonsulExpert), diskalakan untuk
> marketing site 4-halaman ini.

---

## 1. Konsep Dasar

- **Flow = tulang punggung eksekusi** untuk audit, test, dan status.
- **Page/Section = lensa UI/UX** untuk kritik visual — landing page adalah satu halaman
  panjang, jadi "flow" di sini = kumpulan section dalam satu halaman.

**Track:** Tahap 0 (Scope) → Track A (Audit → Fix → Vitest) → Track C (UI/UX visual) → E2E → Final.
Detail tiap tahap: `archive_workflow/reports/workflow/execution-guide.md` (kanonik, masih berlaku).

---

## 2. Rules & Memories

| Kategori | File | Wajib Baca Kapan |
|---|---|---|
| Always-on | `archive_workflow/.devin/rules/quality-radar.md` | Setiap task (K1–K30 + pre-ship audit) |
| Always-on | `archive_workflow/AGENTS.md` | Routing + 12 project rules + self-report checkpoint |
| Lazy senior | `archive_workflow/.devin/rules/ponytail.md` | Sebelum coding |
| Pre-flight | `archive_workflow/.devin/rules/pre-flight-checklist.md` | Awal setiap task |
| QA/QC | `archive_workflow/.devin/rules/qa-qc-workflow-and-status-tracking.md` | Audit/test |
| Flow registry | `archive_workflow/.devin/rules/flow-registry-and-status.md` | Status vocabulary + auto-sync |
| Coverage | `archive_workflow/.devin/rules/flow-coverage-tracking.md` | Planning/re-audit |
| UI/UX audit | `archive_workflow/.devin/rules/ui-ux-deep-audit.md` | Track C |
| Design | `archive_workflow/.devin/rules/design-taste.md` + `.windsurf/rules/taste-skill.md` | Task visual (project ini = scope penuh) |
| E2E | `archive_workflow/.devin/rules/e2e-drift-prevention.md`, `e2e-investigation-no-loop.md`, `.devin/workflows/e2e-fast-track.md` | Playwright run |
| Git | `archive_workflow/.devin/rules/git-auto-commit-strategy.md` + memory `git-auto-commit-preference.md` | Commit di checkpoint logis; push hanya jika diminta |
| Project tech | `.windsurf/rules/project.md`, `vercel-react.md` | Konvensi Tailwind v4, RSC, import order |
| Memories relevan | `archive_workflow/.devin/memories/hero-composition-lessons.md` | Revisi hero (K29 dead space, K30 tipografi fluid, DOM-verify) |

Tidak dipakai di project ini: DB/Prisma/auth/payment rules (domain tidak ada).

---

## 3. Flow Taxonomy (3 flow)

| Tier | Flow | Audit | E2E | Test Scenario | Status |
|---|---|---|---|---|---|
| Core | `landing-page-flow` | `reports/audit/landing-page-flow.md` | `e2e/overflow.spec.ts` | `reports/test-scenarios/landing-page-flow.md` | `reports/status.md` |
| Supporting | `registration-flow` | `reports/audit/registration-flow.md` | `e2e/register.spec.ts` | — | `reports/status.md` |
| Distributed | `static-pages-flow` | `reports/audit/static-pages-flow.md` | — | — | `reports/status.md` |

**Kontrak coverage: 3 flow** — semua wajib muncul di setiap plan (lihat `flow-coverage-matrix.md`).

### Distributed mapping

`static-pages-flow` (/kebijakan-privasi, /syarat-ketentuan, robots, sitemap, OG) tercover via:
- `landing-page-flow` — footer link + metadata homepage
- `registration-flow` — link kebijakan di form /daftar

---

## 4. Peta File Penting

| Area | File |
|---|---|
| Komposisi halaman | `src/app/page.tsx` (urutan 11 section) |
| Copy & data | `src/lib/constants.ts` (NAV_LINKS, FEATURES, METHODS, PRICING, COMPARISON, COMMUNITY, CERTIFICATES, FAQS, PAKET_OPTIONS) |
| Section direvisi | `hero.tsx`, `how-it-works.tsx`, `methods.tsx`, `pricing.tsx`, `certificates.tsx`, `community.tsx`, `cta.tsx` |
| Form pendaftaran | `src/app/daftar/page.tsx`, `src/components/form/registration-form.tsx`, `src/app/api/send-email/route.ts` |
| Brief | `docs/Briefing Revisi Website (1).pdf` (baru), `docs/Briefing Revisi Website.pdf` (revisi sebelumnya, sudah dieksekusi) |

---

## 5. Posisi Terakhir & Tahap Berikutnya

Revisi Website (1): Tahap 0+1 selesai untuk `landing-page-flow` (16 Sep 2026) —
7 item dipetakan ke kode, 4 keputusan OPEN menunggu user.
Tahap berikutnya: keputusan user → Tahap 2 (Fix) → Tahap 3 (verify) → Track C visual.
