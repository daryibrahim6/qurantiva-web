"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import { Pencil, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  name: string;
  url: string;
  icon: LucideIcon;
}

interface NavBarProps {
  items: NavItem[];
  className?: string;
}

export function TubelightNavBar({ items, className }: NavBarProps) {
  const [activeTab, setActiveTab] = useState(items[0].name);
  const clickedRef = useRef(false);

  useEffect(() => {
    let observer: IntersectionObserver | null = null;

    const setupObserver = () => {
      if (observer) observer.disconnect();

      const sections = items
        .map((item) => document.querySelector(item.url.replace(/^\//, "")))
        .filter(Boolean) as HTMLElement[];

      if (sections.length === 0) return;

      observer = new IntersectionObserver(
        (entries) => {
          if (clickedRef.current) return;

          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

          if (visible[0]) {
            const id = visible[0].target.getAttribute("id");
            const match = items.find(
              (item) => item.url.replace(/^\//, "") === `#${id}`,
            );
            if (match) setActiveTab(match.name);
          }
        },
        {
          rootMargin: "-40% 0px -50% 0px",
          threshold: [0, 0.25, 0.5, 0.75, 1],
        },
      );

      sections.forEach((s) => observer!.observe(s));
    };

    setupObserver();

    const mutationObserver = new MutationObserver(() => setupObserver());
    mutationObserver.observe(document.querySelector("main") ?? document.body, {
      childList: true,
    });

    return () => {
      mutationObserver.disconnect();
      observer?.disconnect();
    };
  }, [items]);

  const handleClick = (e: React.MouseEvent, name: string, url: string) => {
    e.preventDefault();
    setActiveTab(name);
    clickedRef.current = true;
    setTimeout(() => {
      clickedRef.current = false;
    }, 1000);

    const id = url.replace(/^\//, "");
    if (id.startsWith("#")) {
      const el = document.querySelector(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        history.pushState(null, "", id);
      } else {
        window.location.assign(url);
      }
    }
  };

  return (
    <>
      {/* Mobile: Dock-style */}
      <div
        className={cn(
          "fixed bottom-4 left-1/2 -translate-x-1/2 z-50 sm:hidden",
          className,
        )}
      >
        <nav
          className="flex items-end gap-1 rounded-2xl border border-paper bg-surface/95 p-2 shadow-lg shadow-accent-900/10"
          aria-label="Navigasi bawah"
        >
          {items.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.name;
            return (
              <Link
                key={item.name}
                href={item.url}
                onClick={(e) => handleClick(e, item.name, item.url)}
                aria-label={item.name}
                className={cn(
                  "group flex min-w-[2.75rem] flex-col items-center gap-0.5 rounded-xl p-1.5 text-center transition-colors",
                  isActive
                    ? "text-accent-900"
                    : "text-accent-600 hover:bg-paper hover:text-accent-900",
                )}
              >
                <motion.div
                  whileTap={{ scale: 0.9 }}
                  className={cn(
                    "relative flex items-center justify-center rounded-xl p-2 transition-colors",
                    isActive
                      ? "bg-primary-500 text-accent-900"
                      : "bg-transparent",
                  )}
                >
                  <Icon size={20} strokeWidth={2.5} />
                  {isActive && (
                    <span className="absolute -top-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent-900" />
                  )}
                </motion.div>
                <span className="max-w-full text-[10px] font-medium leading-none">
                  {item.name}
                </span>
              </Link>
            );
          })}

          <Link
            href="/daftar"
            aria-label="Daftar"
            className="group flex min-w-[2.75rem] flex-col items-center gap-0.5 rounded-xl p-1.5 text-center text-accent-900 transition-colors hover:bg-paper"
          >
            <div className="relative flex items-center justify-center rounded-xl bg-primary-500 p-2 text-accent-900 shadow-sm">
              <Pencil size={20} strokeWidth={2.5} />
            </div>
            <span className="max-w-full text-[10px] font-medium leading-none">
              Daftar
            </span>
          </Link>
        </nav>
      </div>

      {/* Desktop: Tubelight */}
      <div
        className={cn(
          "fixed top-6 left-1/2 -translate-x-1/2 z-50 hidden sm:block",
          className,
        )}
      >
        <div className="flex items-center gap-1.5 rounded-full border border-paper bg-surface/90 p-1.5 shadow-lg shadow-accent-900/10">
          {items.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.name;

            return (
              <Link
                key={item.name}
                href={item.url}
                onClick={(e) => handleClick(e, item.name, item.url)}
                aria-label={item.name}
                className={cn(
                  "relative cursor-pointer text-base font-semibold px-5 py-2.5 rounded-full transition-colors",
                  "text-accent-600 hover:bg-paper hover:text-accent-900",
                  isActive && "text-accent-900",
                )}
              >
                <span className="hidden md:inline">{item.name}</span>
                <span className="md:hidden">
                  <Icon size={20} strokeWidth={2.5} />
                </span>
                {isActive && (
                  <motion.div
                    layoutId="lamp"
                    className="absolute inset-0 w-full rounded-full -z-10"
                    initial={false}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 30,
                    }}
                  >
                    <div className="absolute inset-0 rounded-full bg-paper shadow-[0_0_24px_-4px_color-mix(in_srgb,var(--color-primary-500)_35%,transparent)]" />
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 h-1 w-8 rounded-t-full bg-primary-500">
                      <div className="absolute -left-2 -top-2 h-6 w-12 rounded-full bg-primary-500/30 blur-md" />
                      <div className="absolute -top-1 left-0 h-6 w-8 rounded-full bg-primary-500/30 blur-md" />
                      <div className="absolute top-0 left-2 h-4 w-4 rounded-full bg-primary-500/20 blur-sm" />
                    </div>
                  </motion.div>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
