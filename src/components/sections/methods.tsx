import {
  BookOpen,
  Heart,
  Target,
  FileCheck,
  Brain,
  Clock,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { METHODS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const ICONS = {
  Heart,
  Target,
  FileCheck,
  Brain,
  Clock,
} satisfies Record<string, LucideIcon>;

export function Methods() {
  const methodsSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Metode Qurantiva",
    itemListElement: METHODS.map((method, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: method.name,
      description: method.desc,
    })),
  };

  return (
    <section
      id="methods"
      aria-labelledby="methods-heading"
      className="bg-paper py-20 lg:py-28"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(methodsSchema) }}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2
            id="methods-heading"
            className="text-3xl font-bold text-accent-900 sm:text-4xl"
          >
            Metode yang dipakai
          </h2>
          <p className="mt-3 max-w-3xl text-lg text-accent-600">
            Pendekatan Ummi terstandar untuk bacaan yang tepat makhraj dan
            tajwid sejak awal.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-accent-950 p-7 sm:col-span-2">
            <div className="flex size-12 items-center justify-center rounded-xl bg-primary-500">
              <BookOpen className="size-6 text-accent-900" />
            </div>
            <div>
              <h3 className="text-3xl font-bold text-surface/95 sm:text-4xl">
                Metode Ummi
              </h3>
              <p className="mt-2 max-w-md text-base leading-relaxed text-surface/70">
                Metode terstandar yang dipakai Qurantiva secara penuh. Berfokus
                pada pendekatan ramah, tartil, dan terukur untuk segala usia.
              </p>
            </div>
            <div className="mt-6">
              <Link
                href="#certificates"
                className="inline-flex items-center gap-2 text-sm font-semibold text-surface/90 transition-colors hover:text-primary-500"
              >
                Lihat sertifikasi pengajar
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>

          {METHODS.map((method, index) => {
            const Icon = ICONS[method.icon as keyof typeof ICONS];
            return (
              <div
                key={method.name}
                className={cn(
                  "group relative flex flex-col rounded-2xl border border-accent-900/20 bg-surface p-6 transition-all duration-300",
                  "hover:-translate-y-1 hover:border-primary-500 hover:shadow-lg hover:shadow-primary-500/10",
                  index === 4 && "sm:col-span-2 xl:col-span-3",
                )}
              >
                <div className="flex items-start justify-between">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-primary-500 text-accent-900">
                    <Icon className="size-5" />
                  </div>
                  <span className="text-4xl font-bold tabular-nums text-accent-900/30">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-bold text-accent-900">
                  {method.name}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-accent-600">
                  {method.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
