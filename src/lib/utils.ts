import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { PAKET_OPTIONS } from "./constants";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function buildWaLink(phone: string, message: string) {
  const clean = phone.replace(/[^\d+]/g, "").replace(/\+/g, "");
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${clean}?text=${encoded}`;
}

export function getPackageFullValue(category: string, tierName: string) {
  return (
    PAKET_OPTIONS.find(
      (opt) =>
        opt.startsWith(category) &&
        (opt.includes(` - ${tierName} `) ||
          opt.includes(` - ${tierName} (`) ||
          opt.includes(`${tierName} (`)),
    ) ?? `${category} - ${tierName}`
  );
}
