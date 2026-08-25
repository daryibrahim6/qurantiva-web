import {
  Award,
  Building2,
  GraduationCap,
  Star,
  BookOpen,
  Heart,
} from "lucide-react";
import { CERTIFICATES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const ICONS = [Award, BookOpen, Building2, GraduationCap, Star, Heart];

export function Certificates() {
  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className="bg-paper py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2
            id="certificates-heading"
            className="text-3xl font-bold text-accent-900 sm:text-4xl"
          >
            Sertifikasi &amp; almamater pengajar
          </h2>
          <p className="mt-3 max-w-3xl text-lg text-accent-600">
            Kualitas dan kredibilitas yang bisa kamu percaya.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATES.map((cert, index) => {
            const Icon = ICONS[index] ?? Award;
            const isWide = index === 0 || index === 3 || index === 4;
            return (
              <div
                key={cert.title}
                className={cn(
                  "group flex h-full flex-col gap-1 rounded-2xl border border-accent-900/20 bg-surface p-6 transition-all duration-300",
                  "hover:-translate-y-1 hover:border-primary-500 hover:shadow-lg hover:shadow-primary-500/10",
                  isWide && "lg:col-span-2",
                )}
              >
                <Icon className="size-9 text-accent-900 transition-colors duration-300 group-hover:text-primary-500" />
                <h3 className="mt-2 text-lg font-bold text-accent-900">
                  {cert.title}
                </h3>
                <p className="mt-1 text-base leading-relaxed text-accent-600">
                  {cert.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
