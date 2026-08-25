import {
  Users,
  Gift,
  BookOpen,
  Eye,
  Tag,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { COMMUNITY } from "@/lib/constants";
import { cn } from "@/lib/utils";

const ICONS: Record<string, LucideIcon> = {
  Users,
  Gift,
  BookOpen,
  Eye,
  Tag,
  Sparkles,
};

export function Community() {
  return (
    <section
      id="community"
      aria-labelledby="community-heading"
      className="bg-accent-900 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2
            id="community-heading"
            className="text-3xl font-bold text-surface/95 sm:text-4xl"
          >
            Qurantiva Circle
          </h2>
          <p className="mt-3 max-w-3xl text-lg text-surface/70">
            Komunitas untuk yang pernah belajar di Qurantiva. Tempat berkembang
            bareng, bukan tempat pamer.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {COMMUNITY.map((item, index) => {
            const Icon = ICONS[item.icon] ?? Users;
            const isWide = index === 0 || index === 3 || index === 4;
            return (
              <div
                key={item.title}
                className={cn(
                  "group flex h-full items-start gap-4 rounded-2xl border border-surface/30 bg-accent-900 p-5 shadow-lg shadow-surface/10 transition-all duration-300 hover:-translate-y-1 hover:border-primary-500",
                  isWide && "lg:col-span-2",
                )}
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent-800">
                  <Icon className="size-5 text-primary-500" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-surface/95">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-base leading-relaxed text-surface/70">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
