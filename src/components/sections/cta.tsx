"use client";

import Image from "next/image";
import Link from "next/link";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { Mail, ArrowRight, Radio } from "lucide-react";
import { CONTACTS } from "@/lib/constants";
import { buildWaLink } from "@/lib/utils";
import { trackEvent } from "@/lib/pixel";

export function Cta() {
  const waLink = buildWaLink(
    CONTACTS.waPrimary,
    "Assalamualaikum, saya ingin bertanya tentang program Qurantiva.",
  );

  return (
    <section
      id="cta"
      aria-labelledby="cta-heading"
      className="relative overflow-hidden bg-accent-950 py-20 lg:py-28"
    >
      <Image
        src="/assets/backgrounds/cta-bg.webp"
        alt=""
        fill
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-accent-900/85" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2
            id="cta-heading"
            className="text-3xl font-bold text-surface/95 sm:text-4xl"
          >
            Mulai ngaji minggu ini
          </h2>
          <p className="mt-3 max-w-3xl text-lg text-surface/80">
            Daftar langsung atau tanya-tanya dulu via WhatsApp. Tim kami
            biasanya balas dalam 10 menit di jam aktif.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:flex-wrap">
            <Link
              href="/daftar"
              onClick={() =>
                trackEvent("InitiateCheckout", {
                  content_name: "Daftar kelas privat",
                })
              }
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-500 px-7 py-3.5 text-base font-semibold text-accent-900 shadow-lg transition-all duration-300 hover:bg-primary-400"
            >
              Daftar kelas privat
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("Contact", { content_name: "Chat WhatsApp - CTA" })
              }
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-primary-500/40 px-7 py-3.5 text-base font-semibold text-primary-500 transition-all duration-300 hover:bg-surface hover:text-accent-900"
            >
              <FaWhatsapp className="size-5" aria-hidden="true" />
              Chat WhatsApp dulu
            </a>
            <a
              href="https://whatsapp.com/channel/0029VbCqE6gGE56os4JX7Y0h"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-surface/20 px-7 py-3.5 text-base font-semibold text-surface/95 transition-all duration-300 hover:border-primary-500/40 hover:text-primary-500"
            >
              <Radio className="size-5" aria-hidden="true" />
              Gabung Channel WA
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-6 text-base text-surface/70">
            <a
              href={CONTACTS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 transition-colors hover:text-primary-500"
            >
              <FaInstagram className="size-5" aria-hidden="true" />
              @qurantiva.id
            </a>
            <a
              href={`mailto:${CONTACTS.email}`}
              className="flex items-center gap-2 transition-colors hover:text-primary-500"
            >
              <Mail className="size-5" aria-hidden="true" />
              {CONTACTS.email}
            </a>
            <a
              href={`https://wa.me/${CONTACTS.waPrimary}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 whitespace-nowrap transition-colors hover:text-primary-500"
            >
              <FaWhatsapp className="size-5" aria-hidden="true" />
              {CONTACTS.waPrimaryDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
