# Test Scenarios — landing-page-flow

Skenario verifikasi untuk Revisi Website (1). Setiap skenario punya kriteria PASS objektif
(standar kekuatan assertion — verifikasi positif, bukan cuma "tidak error").

## LP-01 — Hero baru

- H1 berisi "Sudah Lama Ingin Kembali Belajar Al-Qur'an?" (teks persis brief).
- Subtext berisi "Qurantiva membantu Anda kembali belajar Al-Qur'an secara privat, 1-on-1, dengan waktu yang menyesuaikan kehidupan Anda."
- CTA primer teks "Mulai Belajar" → href `/daftar`.
- CTA sekunder "Lihat Cara Mulai" → scroll ke `#how-it-works`.
- Trust strip menampilkan "Privat 1-on-1", "Mentor Tersertifikasi", "Jadwal Fleksibel".
- TIDAK ada lagi teks "Anywhere", "Anytime", "Anyone", "Coba kelas starter", "Rp25rb" di hero.

## LP-02 — Section Cara Mulai

- H2 sesuai keputusan Q4 (verbatim "Kami Tau Anda Sibuk" atau versi dikoreksi).
- Subjudul "Cuman butuh 1 menit untuk Memulai" (atau versi dikoreksi).
- 3 kartu langkah tetap utuh (Isi Formulir / Konfirmasi & Bayar via WA / Tes Level & Mulai Ngaji).

## LP-03 — Section Standar

- H2 "Standar dalam Setiap Proses Belajar" + subjudul "Kami menjaga kualitas pembelajaran dari metode, mentor, hingga lingkungan belajar yang mendukung perkembangan Anda."
- 5 item dengan nomor 01–05: Metode Ummi, Bimbingan Privat 1 on 1, Progress yang Terpantau, Qurantiva Circle, Fleksibel & Efektif — masing-masing dengan deskripsi persis brief.
- Link "Lihat sertifikasi pengajar →" ada dan TIDAK menggantung (href valid sesuai keputusan Q2).

## LP-04 — Harga Paket

- Setiap tier card menampilkan "Nx Pertemuan" sebagai item checklist (bukan cuma di bawah harga): 30-mnt I–IV = 4/6/8/12x; 60-mnt I–IV = 4/6/8/12x; Berkelompok = 10x.
- Checklist menampilkan "Akses Qurantiva Circle" TANPA "(N Bulan)" / "(selama kelas berlangsung)".
- Periode Paket IV sesuai keputusan Q1.
- Semua 4 tab kategori masih berfungsi (tab switch render tier yang benar).
- CTA "Pilih Paket" → `/daftar?paket=...` masih membawa nilai paket yang benar (`getPackageFullValue`).

## LP-05 — Alur Belajar (ganti Sertifikasi)

- Section menampilkan "Alur Belajar Anda di Qurantiva" + sub "Bimbingan privat via Online sampai anda bisa baca Qur'an."
- 4 step bernomor: 01 Mengenal, 02 Mempelajari, 03 Memperbaiki, 04 Mengembangkan — deskripsi persis brief.
- Nav "Sertifikasi" ditangani sesuai keputusan Q2 (label/anchor tidak dead-link).

## LP-06 — Qurantiva Circle section dihapus

- Tidak ada lagi `id="community"` / heading "Qurantiva Circle" sebagai section dedikasi di homepage.
- Konsep Circle tetap muncul di: checklist paket, item 04 Standar, FEATURES, COMPARISON, FAQ (referensi konseptual tetap konsisten).

## LP-07 — Posisi CTA

- Sesuai keputusan Q3: (a) CTA tetap section terakhir setelah FAQ, atau (b) CTA tepat di atas FAQ.
- Heading "Mulai ngaji minggu ini" + 3 tombol (Daftar kelas privat / Chat WhatsApp dulu / Gabung Channel WA) + baris kontak utuh.

## LP-08 — Regression gates

- `npx tsc --noEmit` clean.
- `npx eslint src` clean.
- `npm run build` sukses.
- `npx vitest run` pass.
- `npx playwright test` — overflow 6/6 + register 2/2 pass.
- Track C: screenshot 375/768/1024/1440 (+390/440/320 untuk hero & CTA) — tidak ada overflow, kontras AA, tidak ada dead space K29, CTA wrap check (desktop 1 baris).
