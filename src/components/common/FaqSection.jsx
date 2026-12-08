import { ChevronDown } from "lucide-react";
import SectionHeading from "./SectionHeading";
import JsonLd from "../blog/JsonLd";

// FAQ accordion plus matching FAQPage structured data. Native <details> keeps
// every answer in the HTML (crawlable) and works without JavaScript; the
// structured data uses the same text so it always matches what is shown.
const FaqSection = ({ eyebrow = "FAQS", title, subtitle, faqs, className = "bg-white" }) => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <section className={`${className} py-10 lg:py-12`}>
      <JsonLd data={structuredData} />
      <div className="mx-auto max-w-[860px] px-4 sm:px-6">
        <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />
        <div className="mt-8 space-y-3">
          {faqs.map(({ q, a }, index) => (
            <details
              key={q}
              open={index === 0}
              className="group rounded-xl border border-gray-200 bg-white shadow-sm open:border-[#0d7055]/30"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
                <h3 className="text-[15px] font-semibold leading-snug text-[#1a1a1a]">{q}</h3>
                <ChevronDown className="h-4 w-4 shrink-0 text-[#0d7055] transition group-open:rotate-180" />
              </summary>
              <p className="px-5 pb-5 text-sm leading-6 text-[#1a1a1a]/70">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
