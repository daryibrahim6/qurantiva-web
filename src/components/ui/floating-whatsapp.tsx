"use client";

import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { Radio, X } from "lucide-react";
import { CONTACTS } from "@/lib/constants";
import { buildWaLink } from "@/lib/utils";
import { trackEvent } from "@/lib/pixel";

const WA_CHANNEL_URL = "https://whatsapp.com/channel/0029VbCqE6gGE56os4JX7Y0h";

export function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);
  const waLink = buildWaLink(
    CONTACTS.waPrimary,
    "Assalamualaikum, saya ingin bertanya tentang program Qurantiva.",
  );

  return (
    <div
      className="fixed bottom-24 right-6 z-50 flex flex-col items-end gap-3 sm:bottom-6"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {open && (
        <div className="flex flex-col gap-2">
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("Contact", {
                content_name: "Chat WhatsApp - Floating",
              })
            }
            className="flex items-center gap-3 rounded-full bg-surface px-4 py-3 text-sm font-medium text-accent-900 shadow-lg ring-1 ring-accent-900/20 transition-all hover:bg-paper"
          >
            <FaWhatsapp className="size-5 text-whatsapp" aria-hidden="true" />
            Chat WhatsApp
          </a>
          <a
            href={WA_CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-full bg-surface px-4 py-3 text-sm font-medium text-accent-900 shadow-lg ring-1 ring-accent-900/20 transition-all hover:bg-paper"
          >
            <Radio className="size-5 text-accent-900" aria-hidden="true" />
            Gabung Channel WA
          </a>
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        aria-label={open ? "Tutup menu WhatsApp" : "Buka menu WhatsApp"}
        aria-expanded={open}
        aria-haspopup="true"
        className="relative flex size-14 items-center justify-center rounded-full bg-whatsapp text-surface shadow-lg shadow-whatsapp/30 transition-transform duration-200 hover:scale-110"
      >
        {!open && (
          <span className="absolute inset-0 animate-ping rounded-full bg-whatsapp opacity-20" />
        )}
        {open ? (
          <X className="relative size-6" aria-hidden="true" />
        ) : (
          <FaWhatsapp className="relative size-7" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
