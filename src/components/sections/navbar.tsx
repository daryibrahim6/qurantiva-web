"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { Home, Sparkles, Tag, Award, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const TubelightNavBar = dynamic(
  () =>
    import("@/components/ui/tubelight-navbar").then((m) => m.TubelightNavBar),
  { ssr: false },
);

const NAV_ITEMS = [
  { name: "Beranda", url: "/#hero", icon: Home },
  { name: "Keunggulan", url: "/#features", icon: Sparkles },
  { name: "Paket", url: "/#pricing", icon: Tag },
  { name: "Sertifikasi", url: "/#certificates", icon: Award },
  { name: "FAQ", url: "/#faq", icon: HelpCircle },
];

const DARK_SELECTORS = [
  "#hero",
  "#rating",
  "#rating-gallery",
  "#community",
  "#cta",
  "footer",
];

export function Navbar() {
  const [overDark, setOverDark] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const check = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const y = 50;
        const els = DARK_SELECTORS.map((s) => document.querySelector(s)).filter(
          Boolean,
        ) as HTMLElement[];
        setOverDark(
          els.some((el) => {
            const r = el.getBoundingClientRect();
            return r.top <= y && r.bottom > y;
          }),
        );
        setReady(true);
      });
    };

    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", check);
    };
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary-500 focus:px-6 focus:py-3 focus:text-sm focus:font-semibold focus:text-accent-900 focus:outline-none focus:ring-2 focus:ring-accent-900 focus:ring-offset-2 focus:ring-offset-white"
      >
        Lewati ke konten utama
      </a>
      <div
        className={cn(
          "fixed left-12 top-[28px] z-50 hidden sm:block transition-opacity duration-300",
          ready ? "opacity-100" : "opacity-0",
        )}
      >
        <Link
          href="/"
          aria-label="Qurantiva Beranda"
          onClick={() => {
            if (window.location.pathname === "/") {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          className="relative block h-9 w-[190px] overflow-hidden"
        >
          <Image
            src="/assets/logo/logo-nav-lb.webp"
            alt="Qurantiva"
            fill
            sizes="190px"
            className={cn(
              "object-cover object-left scale-[1.04] origin-left",
              overDark ? "opacity-100" : "opacity-0",
            )}
            priority
          />
          <Image
            src="/assets/logo/logo-nav-dark.webp"
            alt="Qurantiva"
            fill
            sizes="190px"
            className={cn(
              "object-cover object-left scale-x-[1.06] scale-y-[1.04] origin-left",
              overDark ? "opacity-0" : "opacity-100",
            )}
            priority
          />
        </Link>
      </div>

      <div className="fixed right-12 top-6 z-50 hidden sm:block">
        <Link
          href="/daftar"
          className="inline-flex items-center justify-center rounded-full bg-primary-500 px-6 py-3 text-base font-semibold text-accent-900 shadow-lg shadow-primary-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
        >
          Daftar
        </Link>
      </div>

      <TubelightNavBar items={NAV_ITEMS} />
    </>
  );
}
