import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { serviceCardsData, serviceGridData } from "../../data/homeData";
import SectionHeading from "../common/SectionHeading";

// `activeSlug` comes from a service URL (/services/<slug>): that card is
// highlighted (the Services page scrolls it into view).
const CareServicesSection = ({ activeSlug }) => {
  return (
    <section id="care-services" className="bg-[#f4f8f6] py-10 lg:py-12">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
        <SectionHeading
          eyebrow="CARE SERVICES"
          title="Care built around home"
          subtitle="Three focused home health care programs, each delivered by trained clinicians and coordinated through a single point of contact."
        />

        <div className="mx-auto mt-8 grid max-w-[380px] gap-5 md:max-w-[960px] md:grid-cols-3">
          {serviceCardsData.map((card) => {
            const BadgeIcon = card.icon;
            const isActive = card.slug === activeSlug;
            return (
              <article
                key={card.slug}
                id={`care-${card.slug}`}
                aria-current={isActive ? "true" : undefined}
                className={`group flex flex-col overflow-hidden rounded-xl border bg-white shadow-sm transition hover:-translate-y-1.5 hover:shadow-xl ${
                  isActive
                    ? "border-[#0d7055] ring-2 ring-[#0d7055]/30 shadow-xl"
                    : "border-gray-200"
                }`}
              >
                {/* 7:8 frame sits between the photos' own ratios (≈0.80–0.91),
                    so object-cover shows nearly the whole image. The badge is
                    bottom-left so it doesn't cover the logo in the photos. */}
                <div className="relative aspect-[7/8] w-full overflow-hidden bg-[#f4f8f6]">
                  <img
                    src={card.image}
                    alt={`${card.title} by Health Cross home health care, Kolkata`}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-bold backdrop-blur text-[#1a1a1a] shadow-sm">
                    <BadgeIcon className="h-3.5 w-3.5 text-[#0d7055]" />{" "}
                    {card.badge}
                  </span>
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <h3 className="text-[16px] font-bold">{card.title}</h3>
                  <div className="flex-1">
                    <p className="mt-1.5 text-sm leading-5 text-[#1a1a1a]/65">
                      {card.description}
                    </p>

                    {card.highlights && (
                      <ul className="mt-3.5 space-y-1.5 border-t border-gray-100 pt-3.5">
                        {card.highlights.map((point) => (
                          <li key={point} className="flex items-start gap-2 text-xs text-[#1a1a1a]/60">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0d7055]" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <Link
                    to={`/services/${card.slug}`}
                    aria-label={`Learn more about ${card.title}`}
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#0d7055] transition group-hover:gap-3"
                  >
                    Learn more <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-[#0d7055]/25 bg-[#f4f8f6] px-5 py-4">
          <p className="text-sm text-[#1a1a1a]/70">
            Looking for something specific? We offer {serviceGridData.length} home healthcare services in total.
          </p>
          <a
            href="#services-grid"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0d7055] transition hover:gap-3"
          >
            View all services <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default CareServicesSection;
