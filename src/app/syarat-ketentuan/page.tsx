import type { Metadata } from "next";
import { Navbar } from "@/components/sections/navbar";

export const metadata: Metadata = {
  title: "Syarat & Ketentuan - Qurantiva",
  description:
    "Syarat dan ketentuan penggunaan layanan les ngaji online privat Qurantiva.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL ?? "https://qurantiva.online"}/syarat-ketentuan`,
  },
  openGraph: {
    title: "Syarat & Ketentuan - Qurantiva",
    description:
      "Syarat dan ketentuan penggunaan layanan les ngaji online privat Qurantiva.",
    type: "website",
    locale: "id_ID",
    url: `${process.env.NEXT_PUBLIC_SITE_URL ?? "https://qurantiva.online"}/syarat-ketentuan`,
    siteName: "Qurantiva",
  },
  twitter: {
    card: "summary_large_image",
    title: "Syarat & Ketentuan - Qurantiva",
    description:
      "Syarat dan ketentuan penggunaan layanan les ngaji online privat Qurantiva.",
  },
};

export default function SyaratKetentuanPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex flex-1 flex-col bg-white">
        <div className="mx-auto w-full max-w-3xl px-4 py-28 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-accent-900 sm:text-4xl">
            Syarat & Ketentuan
          </h1>
          <p className="mt-4 text-sm text-accent-900/60">
            Terakhir diperbarui: 25 Agustus 2026
          </p>

          <div className="mt-10 space-y-8 text-accent-900/80">
            <section>
              <h2 className="text-xl font-semibold text-accent-900">
                1. Penerimaan Syarat
              </h2>
              <p className="mt-2 leading-relaxed">
                Dengan mengakses, mendaftar, atau menggunakan layanan Qurantiva,
                Anda menyetujui seluruh syarat dan ketentuan yang berlaku di
                situs ini. Jika tidak menyetujui, harap tidak menggunakan
                layanan kami.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-accent-900">
                2. Layanan yang Kami Berikan
              </h2>
              <p className="mt-2 leading-relaxed">
                Qurantiva menyediakan pembelajaran ngaji online privat 1-on-1
                dan berkelompok dengan durasi 30 atau 60 menit. Materi, jadwal,
                dan mentor disesuaikan dengan paket yang dipilih.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-accent-900">
                3. Pendaftaran dan Akun
              </h2>
              <p className="mt-2 leading-relaxed">
                Pengguna wajib memberikan data yang akurat dan benar saat
                mendaftar. Qurantiva berhak menolak atau membatalkan pendaftaran
                jika data tidak lengkap atau tidak dapat dipertanggungjawabkan.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-accent-900">
                4. Jadwal dan Pembatalan
              </h2>
              <p className="mt-2 leading-relaxed">
                Jadwal sesi disepakati setelah konfirmasi WhatsApp dengan tim
                Qurantiva. Pembatalan atau perubahan jadwal dapat dilakukan
                maksimal 24 jam sebelum sesi berlangsung.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-accent-900">
                5. Pembayaran dan Pengembalian
              </h2>
              <p className="mt-2 leading-relaxed">
                Pembayaran dilakukan sesuai paket yang dipilih dan metode yang
                disepakati. Pembayaran yang sudah masuk dapat dikembalikan jika
                sesi belum dimulai, dengan ketentuan yang berlaku dan biaya
                administrasi yang mungkin dikenakan.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-accent-900">
                6. Batasan Tanggung Jawab
              </h2>
              <p className="mt-2 leading-relaxed">
                Qurantiva berupaya memberikan layanan terbaik, tetapi tidak
                bertanggung jawab atas gangguan teknis di luar kendali kami.
                Kinerja belajar tetap bergantung pada usaha dan konsistensi
                masing-masing santri.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-accent-900">
                7. Perubahan Syarat
              </h2>
              <p className="mt-2 leading-relaxed">
                Qurantiva dapat mengubah syarat dan ketentuan sewaktu-waktu.
                Perubahan akan diumumkan melalui situs dan berlaku efektif sejak
                tanggal diperbarui.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-accent-900">
                8. Hubungi Kami
              </h2>
              <p className="mt-2 leading-relaxed">
                Jika ada pertanyaan terkait syarat dan ketentuan ini, silakan
                hubungi kami melalui WhatsApp atau email yang tertera di footer.
              </p>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
