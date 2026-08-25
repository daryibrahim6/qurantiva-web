import {
  UserCheck,
  RefreshCw,
  CalendarClock,
  BookOpen,
  ChartLine,
  Users,
  type LucideIcon,
} from "lucide-react";
import { FEATURES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { FeaturesVideo } from "@/components/sections/features-video";

const ICONS = {
  UserCheck,
  RefreshCw,
  CalendarClock,
  BookOpen,
  ChartLine,
  Users,
} satisfies Record<string, LucideIcon>;

export function Features() {
  const featuresSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Keunggulan Qurantiva",
    itemListElement: FEATURES.map((feature, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: feature.title,
      description: feature.desc,
    })),
  };

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="bg-paper py-20 lg:py-28"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(featuresSchema) }}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2
            id="features-heading"
            className="text-3xl font-bold text-accent-900 sm:text-4xl"
          >
            Apa yang kamu dapat
          </h2>
          <p className="mt-3 max-w-3xl text-lg text-accent-600">
            Keunggulan praktis yang membuat belajar Al-Qur&apos;an di Qurantiva
            lebih terarah.
          </p>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
            {FEATURES.map((feature, index) => {
              const Icon = ICONS[feature.icon as keyof typeof ICONS];
              return (
                <div
                  key={feature.title}
                  className={cn(
                    "group flex h-full flex-col gap-1 rounded-2xl border border-accent-900/20 bg-surface p-5 transition-all duration-300",
                    "hover:-translate-y-1 hover:border-primary-500 hover:shadow-lg hover:shadow-primary-500/10",
                    index === 0 && "sm:col-span-2",
                    index === 5 && "xl:col-span-3",
                  )}
                >
                  <Icon className="size-9 text-accent-900 transition-colors duration-300 group-hover:text-primary-500" />
                  <h3 className="mt-2 text-lg font-bold text-accent-900">
                    {feature.title}
                  </h3>
                  <p className="mt-1 text-base leading-relaxed text-accent-600">
                    {feature.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="hidden xl:block">
            <FeaturesVideo />
          </div>
        </div>
      </div>
    </section>
  );
}
