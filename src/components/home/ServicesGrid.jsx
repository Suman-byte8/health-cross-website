import { useEffect } from "react";
import { ArrowRight, Check } from "lucide-react";
import { serviceGridData } from "../../data/homeData";
import SectionHeading from "../common/SectionHeading";

const singleServices = serviceGridData.filter((s) => !s.subServices);
const categoryServices = serviceGridData.filter((s) => s.subServices);

const cardClass = (isActive) =>
  `flex flex-col rounded-xl border bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:border-[#0d7055]/40 hover:shadow-lg ${
    isActive
      ? "border-[#0d7055] ring-2 ring-[#0d7055]/30 shadow-lg"
      : "border-gray-200"
  }`;

const ContactLink = () => (
  <a
    href="https://wa.me/919732443744"
    target="_blank"
    rel="noreferrer"
    className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#0d7055] transition hover:gap-2"
  >
    Contact Now <ArrowRight className="h-3.5 w-3.5" />
  </a>
);

// `activeSlug` comes from a service URL (/services/<slug>): that card is
// scrolled into view and highlighted.
const ServicesGrid = ({ activeSlug }) => {
  useEffect(() => {
    if (!activeSlug) return;
    // Wait a frame so the route-change scroll-to-top runs first.
    const frame = requestAnimationFrame(() => {
      document
        .getElementById(`service-${activeSlug}`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    return () => cancelAnimationFrame(frame);
  }, [activeSlug]);

  return (
    <section id="services-grid" className="scroll-mt-24 bg-white py-10 lg:py-12">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
        <SectionHeading
          eyebrow={`${serviceGridData.length} HOME SERVICES`}
          title="Everything you need, at home"
          subtitle={'Tap "Contact Now" to check availability in your area — we respond within 30 minutes.'}
        />

        <div className="mt-8 grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {singleServices.map((item) => {
            const Icon = item.icon;
            const isActive = item.slug === activeSlug;
            return (
              <div
                key={item.slug}
                id={`service-${item.slug}`}
                aria-current={isActive ? "true" : undefined}
                className={cardClass(isActive)}
              >
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-[#e5f3ef] text-[#0d7055]">
                  <Icon className="h-7 w-7" />
                </div>
                <div className="mt-3 text-[13.5px] font-bold leading-tight">
                  {item.title}
                </div>
                <div className="mt-1 text-xs text-[#1a1a1a]/60 flex-1">
                  {item.desc}
                </div>
                <ContactLink />
              </div>
            );
          })}
        </div>

        {categoryServices.length > 0 && (
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {categoryServices.map((item) => {
              const Icon = item.icon;
              const isActive = item.slug === activeSlug;
              return (
                <div
                  key={item.slug}
                  id={`service-${item.slug}`}
                  aria-current={isActive ? "true" : undefined}
                  className={cardClass(isActive)}
                >
                  <div className="flex items-center gap-3">
                    <div className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#e5f3ef] text-[#0d7055]">
                      <Icon className="h-7 w-7" />
                    </div>
                    <div>
                      <div className="text-[15px] font-bold leading-tight">
                        {item.title}
                      </div>
                      <div className="mt-1 text-xs text-[#1a1a1a]/60">
                        {item.desc}
                      </div>
                    </div>
                  </div>
                  <ul className="mt-4 grid flex-1 content-start gap-x-4 gap-y-2 sm:grid-cols-2">
                    {item.subServices.map((sub) => (
                      <li key={sub} className="flex items-start gap-2 text-[13px] leading-snug text-[#1a1a1a]/80">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0d7055]" />
                        {sub}
                      </li>
                    ))}
                  </ul>
                  <ContactLink />
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default ServicesGrid;
