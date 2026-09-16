import dynamic from "next/dynamic";
import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Features } from "@/components/sections/features";
import { Methods } from "@/components/sections/methods";
import { Comparison } from "@/components/sections/comparison";

const Rating = dynamic(() =>
  import("@/components/sections/rating").then((m) => m.Rating),
);
const AlurBelajar = dynamic(() =>
  import("@/components/sections/alur-belajar").then((m) => m.AlurBelajar),
);
const Pricing = dynamic(() =>
  import("@/components/sections/pricing").then((m) => m.Pricing),
);
const Faq = dynamic(() =>
  import("@/components/sections/faq").then((m) => m.Faq),
);
const Cta = dynamic(() =>
  import("@/components/sections/cta").then((m) => m.Cta),
);

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex flex-1 flex-col">
        <Hero />
        <HowItWorks />
        <Methods />
        <Pricing />
        <Comparison />
        <Features />
        <Rating />
        <AlurBelajar />
        <Cta />
        <Faq />
      </main>
    </>
  );
}
