import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Plus_Jakarta_Sans, Amiri } from "next/font/google";
import { MotionConfig } from "motion/react";
import { cn } from "@/lib/utils";
import { FloatingWhatsApp } from "@/components/ui/floating-whatsapp";
import { Footer } from "@/components/sections/footer";
import "./globals.css";

const META_PIXEL_ID = "1526407265430075";
// Kontainer Google Tag Manager klien (berisi tag konversi Google Ads).
const GTM_ID = "GTM-M6KGW96B";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const amiri = Amiri({
  variable: "--font-arabic",
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://qurantiva.online",
  ),
  title: "Qurantiva - Les Ngaji Online Privat 1-on-1",
  description:
    "Les ngaji online privat 1-on-1 dengan mentor hafidz bersertifikat. Pilih durasi 30 atau 60 menit, mulai dari Rp180.000. Jadwal fleksibel, cocok untuk dewasa & anak.",
  keywords: [
    "belajar ngaji online",
    "mengaji online",
    "kursus mengaji privat",
    "Qurantiva",
    "belajar Al-Qur'an",
    "ngaji daring",
    "kelas ngaji online",
    "les mengaji privat",
    "mentor hafidz bersertifikat",
    "privat 1-on-1 Al-Qur'an",
    "pendidikan Al-Qur'an daring",
    "les ngaji 30 menit",
    "les ngaji 60 menit",
    "paket ngaji privat murah",
    "kursus ngaji online dewasa",
  ],
  authors: [{ name: "Qurantiva" }],
  creator: "Qurantiva",
  publisher: "Qurantiva",
  alternates: {
    canonical: process.env.NEXT_PUBLIC_SITE_URL ?? "https://qurantiva.online",
  },
  openGraph: {
    title: "Qurantiva - Les Ngaji Online Privat 1-on-1",
    description:
      "Les ngaji online privat 1-on-1 dengan mentor hafidz bersertifikat. Pilih durasi 30 atau 60 menit, mulai dari Rp180.000. Jadwal fleksibel.",
    type: "website",
    locale: "id_ID",
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://qurantiva.online",
    siteName: "Qurantiva",
  },
  twitter: {
    card: "summary_large_image",
    title: "Qurantiva - Les Ngaji Online Privat 1-on-1",
    description:
      "Les ngaji online privat 1-on-1 dengan mentor hafidz bersertifikat. Pilih durasi 30 atau 60 menit, mulai dari Rp180.000.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={cn(
        jakartaSans.variable,
        amiri.variable,
        "h-full antialiased scroll-smooth",
      )}
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            title="Google Tag Manager"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* Snippet resmi GTM; afterInteractive sesuai panduan next/script untuk tag manager. */}
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`,
          }}
        />
        <script
          id="meta-pixel"
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${META_PIXEL_ID}');fbq('track','PageView');`,
          }}
        />
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element -- Meta Pixel tracking pixel */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
            alt=""
          />
        </noscript>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
        <Footer />
        <FloatingWhatsApp />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "EducationalOrganization",
              name: "Qurantiva",
              url:
                process.env.NEXT_PUBLIC_SITE_URL ?? "https://qurantiva.online",
              description:
                "Les ngaji online privat 1-on-1 dengan mentor hafidz bersertifikat. Tersedia paket durasi 30 menit & 60 menit, mulai dari Rp180.000.",
              sameAs: ["https://instagram.com/qurantiva.id"],
            }),
          }}
        />
      </body>
    </html>
  );
}
