import { FAQS } from "@/lib/constants";
import { FAQSection } from "@/components/ui/faq-section";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.answer.replace(/\n+/g, " "),
    },
  })),
};

const mid = Math.ceil(FAQS.length / 2);
const faqsLeft = FAQS.slice(0, mid).map((f) => ({
  question: f.question,
  answer: f.answer,
}));
const faqsRight = FAQS.slice(mid).map((f) => ({
  question: f.question,
  answer: f.answer,
}));

export function Faq() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <FAQSection
        id="faq"
        title="FAQ"
        faqsLeft={faqsLeft}
        faqsRight={faqsRight}
        className="bg-paper"
      />
    </>
  );
}
