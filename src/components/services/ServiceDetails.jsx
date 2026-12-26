import { IndianRupee } from "lucide-react";

// Formats a rupee amount the Indian way (1,00,000). Same output at build
// time and in the browser, so pre-rendered pages hydrate cleanly.
const formatRupees = (amount) => `₹${new Intl.NumberFormat("en-IN").format(amount)}`;

const hasPrice = (price) => typeof price?.amount === "number";

// The per-service sections of /services/<slug>, from src/data/serviceDetails:
// "About this service", "How it works" and "Price". Each one is shown only
// when it has content; with none, nothing is rendered at all.
const ServiceDetails = ({ title, details = {} }) => {
  const intro = details.intro ?? [];
  const steps = details.howItWorks ?? [];
  const price = hasPrice(details.price) ? details.price : null;
  if (intro.length === 0 && steps.length === 0 && !price) return null;

  return (
    <section className="bg-white py-10 lg:py-12">
      <div className="mx-auto grid max-w-[1180px] gap-8 px-4 sm:px-6 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="space-y-10">
          {intro.length > 0 && (
            <div>
              <h2 className="text-[24px] font-bold leading-tight tracking-tight lg:text-[28px]">
                About this service
              </h2>
              <span className="mt-3 block h-1 w-12 rounded-full bg-[#0d7055]" aria-hidden="true" />
              <div className="mt-4 space-y-4 text-[15px] leading-7 text-[#1a1a1a]/75">
                {intro.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          )}

          {steps.length > 0 && (
            <div>
              <h2 className="text-[24px] font-bold leading-tight tracking-tight lg:text-[28px]">
                How it works
              </h2>
              <span className="mt-3 block h-1 w-12 rounded-full bg-[#0d7055]" aria-hidden="true" />
              <ol className="mt-5 space-y-4">
                {steps.map((step, index) => {
                  const { title: stepTitle, text } = typeof step === "string" ? { text: step } : step;
                  return (
                    <li key={`${index}-${stepTitle ?? text}`} className="flex gap-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e5f3ef] text-sm font-bold text-[#0d7055]">
                        {index + 1}
                      </span>
                      <div className="pt-1.5">
                        {stepTitle && <h3 className="text-[15px] font-bold">{stepTitle}</h3>}
                        {text && (
                          <p className={`${stepTitle ? "mt-1" : ""} text-sm leading-6 text-[#1a1a1a]/70`}>{text}</p>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          )}
        </div>

        {price && (
          <aside className="self-start rounded-xl border border-gray-200 bg-[#f4f8f6] p-6 shadow-sm">
            <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#0d7055]">
              <IndianRupee className="h-3.5 w-3.5" /> Price
            </h2>
            <p className="mt-3 text-[30px] font-bold leading-none tracking-tight">
              {formatRupees(price.amount)}
              {price.unit && <span className="ml-1.5 text-sm font-medium text-[#1a1a1a]/60">{price.unit}</span>}
            </p>
            <p className="mt-2 text-xs text-[#1a1a1a]/60">{title}</p>
            {price.note && <p className="mt-3 text-sm leading-6 text-[#1a1a1a]/70">{price.note}</p>}
          </aside>
        )}
      </div>
    </section>
  );
};

export default ServiceDetails;
