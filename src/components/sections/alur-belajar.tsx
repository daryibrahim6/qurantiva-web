import {
  Award,
  Building2,
  GraduationCap,
  Star,
  BookOpen,
  Heart,
} from "lucide-react";
import { CERTIFICATES } from "@/lib/constants";

const STEPS = [
  {
    title: "Mengenal",
    desc: "Tutor memahami tingkat kemampuan awal dan kebutuhan spesifik belajarmu.",
  },
  {
    title: "Mempelajari",
    desc: "Materi dan kurikulum disesuaikan penuh dengan tahap serta ritme belajarmu.",
  },
  {
    title: "Memperbaiki",
    desc: "Tutor mengoreksi kesalahan bacaan secara langsung menggunakan metode Ummi.",
  },
  {
    title: "Mengembangkan",
    desc: "Progress dipantau secara berkala hingga kamu benar-benar lancar membaca Al-Qur'an.",
  },
];

const ICONS = [Award, BookOpen, Building2, GraduationCap, Star, Heart];

export function AlurBelajar() {
  return (
    <section
      id="alur-belajar"
      aria-labelledby="alur-belajar-heading"
      className="bg-paper py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2
            id="alur-belajar-heading"
            className="text-3xl font-bold text-accent-900 sm:text-4xl"
          >
            Alur belajar kamu di Qurantiva
          </h2>
          <p className="mt-3 max-w-3xl text-lg text-accent-600">
            Bimbingan privat online sampai kamu bisa baca Al-Qur&apos;an.
          </p>
        </div>

        <ol className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {STEPS.map((step, index) => (
            <li key={step.title} className="relative">
              <div className="flex items-center gap-4">
                <span className="text-5xl font-bold tabular-nums text-primary-500">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div
                  aria-hidden="true"
                  className="h-0.5 flex-1 bg-accent-900/15"
                />
              </div>
              <h3 className="mt-5 text-xl font-bold text-accent-900">
                {step.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-accent-600">
                {step.desc}
              </p>
            </li>
          ))}
        </ol>

        <div
          id="sertifikasi"
          className="mt-16 scroll-mt-28 rounded-2xl border border-accent-900/20 bg-surface p-7 sm:p-10"
        >
          <h3 className="text-2xl font-bold text-accent-900">
            Sertifikasi &amp; almamater pengajar
          </h3>
          <p className="mt-2 text-base text-accent-600">
            Kualitas dan kredibilitas yang bisa kamu percaya.
          </p>
          <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATES.map((cert, index) => {
              const Icon = ICONS[index] ?? Award;
              return (
                <li key={cert.title} className="flex items-start gap-4">
                  <Icon className="mt-0.5 size-7 shrink-0 text-accent-900" />
                  <div>
                    <p className="text-base font-bold text-accent-900">
                      {cert.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-accent-600">
                      {cert.desc}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
