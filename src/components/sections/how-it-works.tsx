import {
  ArrowRight,
  ClipboardList,
  MessageSquare,
  BookOpen,
} from "lucide-react";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    icon: ClipboardList,
    title: "Isi Formulir",
    desc: "Isi formulir pendaftaran singkat di halaman website. Pilih paket kelas yang ingin kamu ambil.",
    benefits: [
      "Formulir cepat hanya 2 menit",
      "Pilih paket sesuai kebutuhanmu",
    ],
  },
  {
    icon: MessageSquare,
    title: "Konfirmasi & Bayar via WA",
    desc: "Setelah isi form, kamu langsung terhubung ke WhatsApp Admin. Di sana, kita sepakati jadwal tetap, gender tutor, dan menyelesaikan pembayaran.",
    benefits: [
      "Konfirmasi jadwal fleksibel langsung di WA",
      "Pembayaran aman via transfer/Qris",
      "Garansi kecocokan gender tutor",
      "Proses konfirmasi sekitar 15 menit",
    ],
  },
  {
    icon: BookOpen,
    title: "Tes Level & Mulai Ngaji",
    desc: "Setelah pembayaran dikonfirmasi, kamu akan melakukan tes singkat untuk memetakan kemampuan sesuai opsi yang kamu pilih. Selanjutnya, pengajar khususmu akan menghubungi via WA untuk mengirim akses kelas dan mulai mengaji.",
    benefits: [
      "Tes level setelah bayar untuk pemetaan materi",
      "Dihubungi langsung oleh pengajar via WA",
      "Belajar interaktif via Zoom atau Google Meet",
      "Sesi pertama bisa mulai 1x24 jam setelah bayar",
    ],
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-heading"
      className="bg-paper py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2
            id="how-heading"
            className="text-3xl font-bold text-accent-900 sm:text-4xl"
          >
            Cara mulai
          </h2>
          <p className="mt-3 text-lg text-accent-600">
            Tiga langkah. Dari daftar sampai ngaji pertama, cuma butuh satu
            hari.
          </p>
        </div>

        <div className="relative mx-auto mb-8 w-full max-w-7xl">
          <div
            aria-hidden="true"
            className="absolute left-[16.6667%] top-1/2 h-0.5 w-[66.6667%] -translate-y-1/2 bg-primary-500/30"
          />
          <div className="relative grid grid-cols-3">
            {STEPS.map((_, index) => (
              <div
                key={index}
                className="flex h-8 w-8 items-center justify-center justify-self-center rounded-full bg-primary-500 font-semibold text-accent-900 ring-4 ring-paper"
              >
                {index + 1}
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className={cn(
                  "rounded-2xl border border-accent-900/20 bg-surface p-7 transition-all duration-300",
                  "hover:-translate-y-1 hover:border-primary-500 hover:shadow-lg hover:shadow-primary-500/10",
                )}
              >
                <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-primary-500">
                  <Icon className="size-6 text-accent-900" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-accent-900">
                  {step.title}
                </h3>
                <p className="mb-6 text-base leading-relaxed text-accent-600">
                  {step.desc}
                </p>
                <ul className="space-y-3">
                  {step.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-3">
                      <div className="flex size-4 shrink-0 items-center justify-center rounded-full bg-paper">
                        <div className="size-2 rounded-full bg-primary-500" />
                      </div>
                      <span className="text-base text-accent-600">
                        {benefit}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <ShimmerButton href="/daftar">
            Daftar sekarang
            <ArrowRight className="size-5" />
          </ShimmerButton>
        </div>
      </div>
    </section>
  );
}
