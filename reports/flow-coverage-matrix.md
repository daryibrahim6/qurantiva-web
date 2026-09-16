# Flow Coverage Matrix — Qurantiva

Matrix semua flow audit → status, prioritas, next action. Update setiap status berubah.
Kontrak: jumlah file di `reports/audit/*.md` = **3 flow**.

| # | Flow | Tier | Prioritas | Status | Next Action |
|---|---|---|---|---|---|
| 1 | `landing-page-flow` | Core | P0 | AMAN | Revisi (1) + Track C sweep selesai (16 Sep): keyboard/aria/kontras/reduced-motion(MotionConfig)/anchor/heading/alt/micro-UX verified; gate re-run hijau. Caveat: tanpa sesi AT nyata. Open flag: periode Paket IV (keputusan bisnis, revertible). |
| 2 | `registration-flow` | Supporting | P1 | CLEAR | Regression gate hijau pasca-revisi (16/16 e2e). Track C dijadwalkan terpisah kalau user mau. |
| 3 | `static-pages-flow` | Distributed | P3 | DISTRIBUTED (CLEAR) | Tidak ada aksi — ikut tercover via 2 parent. Re-evaluasi kalau konten legal berubah. |

## Cross-cutting

| Item | Status | Next Action |
|---|---|---|
| Micro-UX sweep | Done | Semua aksi non-navigasi di landing ber-feedback visual (tab switch, accordion expand). Verified via Track C sweep 16 Sep. |
| Overflow regression | Done | `e2e/overflow.spec.ts` 12/12 di app benar. |
| SEO/metadata spot-check | Done | `layout.tsx` metadata generik (tidak pakai tagline lama); methodsSchema JSON-LD ikut METHODS baru; faqSchema utuh; sitemap level-halaman tidak terdampak. |
| Env/tooling | Done | `archive_workflow` di-exclude tsconfig+eslint; `PLAYWRIGHT_PORT` utk collision port. |
