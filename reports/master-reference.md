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
| Komposisi halaman | `src/app/page.tsx` — Navbar + 10 section (Hero → HowItWorks → Methods → Pricing → Comparison → Features → Rating → AlurBelajar → Cta → Faq) + Footer |
| Copy & data | `src/lib/constants.ts` (CONTACTS, NAV_LINKS, FEATURES, METHODS, PRICING, COMPARISON, CERTIFICATES, FAQS, PEKERJAAN_OPTIONS, PAKET_OPTIONS — COMMUNITY sudah dihapus) |
| Section direvisi | `hero.tsx`, `how-it-works.tsx`, `methods.tsx`, `pricing.tsx`, `alur-belajar.tsx` (baru, gantikan `certificates.tsx`), `cta.tsx` — `community.tsx` dihapus |
| Form pendaftaran | `src/app/daftar/page.tsx`, `src/components/form/registration-form.tsx`, `src/app/api/send-email/route.ts` |
| Brief | `docs/Briefing Revisi Website (1).pdf` (baru), `docs/Briefing Revisi Website.pdf` (revisi sebelumnya, sudah dieksekusi) |

---

## 5. Posisi Terakhir & Tahap Berikutnya

Revisi Website (1) **selesai penuh** (16 Sep 2026): Tahap 0–3 + Track C sweep done →
`landing-page-flow` = **AMAN** (caveat: tanpa sesi AT nyata). `registration-flow` = CLEAR,
`static-pages-flow` = DISTRIBUTED (CLEAR).

Tahap berikutnya (open):
- Keputusan bisnis: periode Paket IV 30-mnt `/2 bulan` vs `/3 bulan` (revertible 1 baris).
- Track C untuk `registration-flow` kalau user mau (form interaktif — saat ini baru tercover e2e + label inspection).
