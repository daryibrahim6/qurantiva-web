import type { Metadata } from "next";
import { Navbar } from "@/components/sections/navbar";

export const metadata: Metadata = {
  title: "Kebijakan Privasi - Qurantiva",
  description:
    "Kebijakan privasi dan pengelolaan data pengguna layanan Qurantiva.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL ?? "https://qurantiva.online"}/kebijakan-privasi`,
  },
  openGraph: {
    title: "Kebijakan Privasi - Qurantiva",
    description:
      "Kebijakan privasi dan pengelolaan data pengguna layanan Qurantiva.",
    type: "website",
    locale: "id_ID",
    url: `${process.env.NEXT_PUBLIC_SITE_URL ?? "https://qurantiva.online"}/kebijakan-privasi`,
    siteName: "Qurantiva",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kebijakan Privasi - Qurantiva",
    description:
      "Kebijakan privasi dan pengelolaan data pengguna layanan Qurantiva.",
  },
};

export default function KebijakanPrivasiPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex flex-1 flex-col bg-white">
        <div className="mx-auto w-full max-w-3xl px-4 py-28 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-accent-900 sm:text-4xl">
            Kebijakan Privasi
          </h1>
          <p className="mt-4 text-sm text-accent-900/60">
            Terakhir diperbarui: 25 Agustus 2026
          </p>

          <div className="mt-10 space-y-8 text-accent-900/80">
            <section>
              <h2 className="text-xl font-semibold text-accent-900">
                1. Informasi yang Kami Kumpulkan
              </h2>
              <p className="mt-2 leading-relaxed">
                Saat mendaftar, kami mengumpulkan nama lengkap, nomor WhatsApp,
                tanggal lahir, pekerjaan, asal kota, serta informasi terkait
                paket les yang dipilih. Data ini digunakan untuk proses
                pendaftaran dan komunikasi.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-accent-900">
                2. Penggunaan Informasi
              </h2>
              <p className="mt-2 leading-relaxed">
                Data pengguna digunakan untuk menghubungi calon santri, menyusun
                jadwal les, menentukan mentor yang sesuai, serta mengirimkan
                konfirmasi pembayaran dan materi pembelajaran.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-accent-900">
                3. Penyimpanan dan Keamanan Data
              </h2>
              <p className="mt-2 leading-relaxed">
                Qurantiva menyimpan data di sistem yang terlindungi dan hanya
                dapat diakses oleh pihak yang berwenang. Kami tidak menjual,
                menyewakan, atau membagikan data pribadi kepada pihak ketiga
                tanpa izin pengguna.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-accent-900">
                4. Cookie dan Teknologi Pelacakan
              </h2>
              <p className="mt-2 leading-relaxed">
                Situs ini dapat menggunakan cookie dan teknologi pelacakan untuk
                analisis penggunaan serta optimalisasi layanan. Pengguna dapat
                mengatur preferensi cookie melalui pengaturan browser.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-accent-900">
                5. Hak Pengguna
              </h2>
              <p className="mt-2 leading-relaxed">
                Pengguna berhak mengakses, mengubah, atau menghapus data pribadi
                yang tersimpan. Untuk mengajukan permintaan tersebut, silakan
                hubungi tim Qurantiva melalui WhatsApp atau email.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-accent-900">
                6. Perubahan Kebijakan Privasi
              </h2>
              <p className="mt-2 leading-relaxed">
                Kebijakan privasi ini dapat diperbarui sewaktu-waktu. Setiap
                perubahan akan diumumkan di situs dan berlaku efektif sejak
                tanggal diperbarui.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-accent-900">
                7. Hubungi Kami
              </h2>
              <p className="mt-2 leading-relaxed">
                Jika ada pertanyaan mengenai kebijakan privasi ini, silakan
                hubungi kami melalui WhatsApp atau email yang tertera di footer.
              </p>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
