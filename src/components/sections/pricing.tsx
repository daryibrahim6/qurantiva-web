"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Gift } from "lucide-react";
import { motion } from "motion/react";
import { PRICING } from "@/lib/constants";
import { cn, getPackageFullValue } from "@/lib/utils";
import { trackEvent } from "@/lib/pixel";

function TierCard({
  category,
  tier,
  className,
}: {
  category: (typeof PRICING)[number];
  tier: (typeof category.tiers)[number];
  className?: string;
}) {
  const fullValue = getPackageFullValue(category.category, tier.name);
  const title = category.tiers.length > 1 ? tier.name : category.category;
  const frequency = "frequency" in tier ? tier.frequency : undefined;

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={cn(
        "relative flex flex-col rounded-2xl border-2 bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary-500 hover:shadow-lg hover:shadow-primary-500/10",
        tier.recommended
          ? "border-primary-500 shadow-lg shadow-primary-500/10"
          : "border-accent-900/15",
        className,
      )}
    >
      {tier.recommended && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary-500 px-3 py-1 text-xs font-bold text-accent-900 shadow-sm">
          Paling Populer
        </span>
      )}

      <h3 className="mb-2 text-xl font-bold text-accent-900">{title}</h3>
      <div className="mb-6 flex flex-col gap-1">
        <div className="flex flex-wrap items-baseline gap-1">
          <span className="text-3xl font-bold text-accent-900">
            {tier.price}
          </span>
          {tier.period && (
            <span className="whitespace-nowrap text-base text-accent-900/70 lg:text-sm">
              {tier.period}
            </span>
          )}
        </div>
        <p className="text-sm text-accent-900/70">
          {frequency ?? tier.meetings}
        </p>
        <p className="text-sm text-accent-900/70">{tier.duration}</p>
      </div>

      <ul className="mb-6 flex flex-1 flex-col gap-2">
        {frequency && (
          <li className="flex items-start gap-2 text-base text-accent-700">
            <Check className="mt-0.5 size-4 shrink-0 text-accent-900" />
            {tier.meetings}
          </li>
        )}
        {category.features.map((feature) => {
          const isGift = "gift" in feature && feature.gift;
          return (
            <li
              key={feature.text}
              className="flex items-start gap-2 text-base text-accent-700"
            >
              {isGift ? (
                <Gift className="mt-0.5 size-4 shrink-0 text-accent-900" />
              ) : (
                <Check className="mt-0.5 size-4 shrink-0 text-accent-900" />
              )}
              {feature.text}
            </li>
          );
        })}
      </ul>

      <Link
        href={`/daftar?paket=${encodeURIComponent(fullValue)}`}
        onClick={() =>
          trackEvent("InitiateCheckout", { content_name: fullValue })
        }
        className={cn(
          "mt-auto inline-flex w-full items-center justify-center rounded-full border-2 px-4 py-3 text-base font-semibold transition-all hover:shadow-lg",
          tier.recommended
            ? "border-primary-500 bg-primary-500 text-accent-900 hover:bg-primary-500/90"
            : "border-accent-900/15 text-accent-900 hover:border-primary-500 hover:bg-paper",
        )}
      >
        {category.ctaText}
      </Link>
    </motion.div>
  );
}

export function Pricing() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeCategory = PRICING[activeIndex];

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="bg-paper py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-8 max-w-3xl text-center">
          <h2
            id="pricing-heading"
            className="text-3xl font-bold text-accent-900 sm:text-4xl"
          >
            Harga Paket
          </h2>
          <p className="mt-3 text-lg text-accent-600">
            Pilihan Paket &amp; Investasi Belajar Ngaji Online
          </p>
        </div>

        <div
          className="mb-10 flex flex-wrap justify-center gap-2"
          role="tablist"
          aria-label="Pilih kategori paket"
        >
          {PRICING.map((cat, i) => (
            <button
              key={cat.slug}
              id={`tab-${cat.slug}`}
              type="button"
              onClick={() => setActiveIndex(i)}
              role="tab"
              aria-selected={i === activeIndex}
              aria-controls={`pricing-panel-${cat.slug}`}
              className={cn(
                "rounded-full px-5 py-2.5 text-sm font-semibold transition-all",
                i === activeIndex
                  ? "bg-primary-500 text-accent-900 shadow-md shadow-primary-500/20"
                  : "border border-accent-900/20 bg-surface text-accent-900 hover:border-primary-500 hover:text-accent-900",
              )}
            >
              {cat.category}
            </button>
          ))}
        </div>

        <div
          id={`pricing-panel-${activeCategory.slug}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeCategory.slug}`}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {activeCategory.tiers.map((tier) => {
            const gridSpan =
              activeCategory.tiers.length === 1
                ? "sm:col-span-2 lg:col-span-2 lg:col-start-2"
                : activeCategory.tiers.length === 2
                  ? "lg:col-span-2"
                  : "";

            return (
              <TierCard
                key={`${activeCategory.slug}-${tier.name}`}
                category={activeCategory}
                tier={tier}
                className={gridSpan}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
