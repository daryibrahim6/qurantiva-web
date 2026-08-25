import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/sections/navbar";
import { RegistrationForm } from "@/components/form/registration-form";

export const metadata: Metadata = {
  title: "Daftar Les Ngaji Online Qurantiva",
  description:
    "Daftar les ngaji online di Qurantiva: paket privat 30/60 menit, Kelas Starter Rp25.000, dan Kelas Berkelompok. Mentor hafidz bersertifikat, jadwal fleksibel, langsung konfirmasi WhatsApp.",
  keywords: [
    "daftar les ngaji online",
    "pendaftaran qurantiva",
    "les ngaji privat 30 menit",
    "les ngaji privat 60 menit",
    "kelas starter ngaji",
    "kelas ngaji berkelompok",
    "daftar mengaji online",
  ],
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL ?? "https://qurantiva.online"}/daftar`,
  },
  openGraph: {
    title: "Daftar Les Ngaji Online Qurantiva",
    description:
      "Pilih paket 30/60 menit, Kelas Starter, atau Kelas Berkelompok. Daftar sekarang dan konfirmasi via WhatsApp.",
    type: "website",
    locale: "id_ID",
    url: `${process.env.NEXT_PUBLIC_SITE_URL ?? "https://qurantiva.online"}/daftar`,
    siteName: "Qurantiva",
  },
  twitter: {
    card: "summary_large_image",
    title: "Daftar Les Ngaji Online Qurantiva",
    description:
      "Pilih paket 30/60 menit, Kelas Starter, atau Kelas Berkelompok. Daftar sekarang.",
  },
};

export default function DaftarPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex flex-1 flex-col bg-white">
        <div className="mx-auto w-full max-w-7xl px-4 pt-28 pb-16 sm:px-6 sm:pb-12 lg:pt-32 lg:pb-16">
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-accent-900 transition-colors hover:text-primary-500"
          >
            <ArrowLeft className="size-4" />
            Kembali ke Beranda
          </Link>

          <div className="mb-8">
            <h1 className="text-3xl font-bold text-accent-900 sm:text-4xl">
              Daftar Les Ngaji Online Qurantiva
            </h1>
            <p className="mt-3 text-accent-900/80">
              Isi data dan pilih paket yang sesuai. Tim kami akan menghubungi
              kamu via WhatsApp untuk konfirmasi pendaftaran.
            </p>
          </div>

          <div className="rounded-2xl border border-accent-900/15 bg-white p-5 shadow-sm sm:p-6">
            <Suspense
              fallback={
                <div className="py-8 text-center text-accent-900">
                  Memuat form...
                </div>
              }
            >
              <RegistrationForm />
            </Suspense>
          </div>
        </div>
      </main>
    </>
  );
}
