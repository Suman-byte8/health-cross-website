import { Link } from "react-router-dom";
import { AlertTriangle, ArrowRight, Check, IndianRupee, MessageCircle, Phone } from "lucide-react";
import Seo from "../components/common/Seo";
import PageHeader from "../components/common/PageHeader";
import FaqSection from "../components/common/FaqSection";
import ReviewInfo from "../components/common/ReviewInfo";
import JsonLd from "../components/blog/JsonLd";
import { reviewSchema } from "../components/blog/blogUtils";
import { CALL_DISPLAY, CALL_HREF, whatsappLink } from "../utils/contact";
import { doctors, specialties } from "../data/doctors";
import { getService } from "../data/services";
import { absoluteUrl, orgRef } from "../siteConfig";

// Indian digit grouping (1,00,000); same output at build time and in the browser.
const formatRupees = (amount) => `₹${new Intl.NumberFormat("en-IN").format(amount)}`;

const specialtyLabel = Object.fromEntries(specialties.map((s) => [s.id, s.label]));

// schema.org Service from the same data the page shows, provided by the
// home page's MedicalBusiness (@id). An Offer is only included when a real
// starting price is shown on the page.
const serviceData = (service) => {
  const url = absoluteUrl(`/services/${service.slug}`);
  const entry = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.answer,
    url,
    areaServed: { "@type": "City", name: "Kolkata" },
    provider: orgRef,
    ...(service.price && {
      offers: {
        "@type": "Offer",
        price: service.price.amount,
        priceCurrency: "INR",
        ...(service.price.unit && { description: service.price.unit }),
      },
    }),
  };
  const review = reviewSchema(service);
  return Object.keys(review).length > 0
    ? [entry, { "@context": "https://schema.org", "@type": "WebPage", url, name: service.title, ...review }]
    : entry;
};

const SectionTitle = ({ children }) => (
  <>
    <h2 className="text-[22px] font-bold leading-tight tracking-tight lg:text-[26px]">{children}</h2>
    <span className="mt-3 block h-1 w-12 rounded-full bg-[#0d7055]" aria-hidden="true" />
  </>
);

const CheckList = ({ items }) => (
  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
    {items.map((item) => (
      <li key={item} className="flex items-start gap-2 text-sm leading-6 text-[#1a1a1a]/75">
        <Check className="mt-1 h-4 w-4 shrink-0 text-[#0d7055]" />
        {item}
      </li>
    ))}
  </ul>
);

// /services/<slug>, in this order: H1, direct answer, call and WhatsApp,
// contact card, starting price, what is included, who it suits, how it works,
// relevant clinicians, FAQs, related services. Sections with no content
// (e.g. copy still awaiting medical review) are left out.
export default function ServicePage({ slug }) {
  const service = getService(slug);
  const clinicians = doctors.filter((d) => service.clinicians.includes(d.specialty));
  const related = service.related.map(getService);

  return (
    <div className="bg-[#fafbf9] text-[#1a1a1a]">
      <Seo
        title={`${service.title.replace(/\d+\s*[×x]\s*\d+\s*/, "")} in Kolkata`}
        description={`${service.summary} Book ${service.title} with Health Cross Organization in Kolkata.`}
        path={`/services/${service.slug}`}
      />
      <PageHeader
        eyebrow="Our Services"
        title={service.h1}
        description={service.answer}
        crumbs={[{ label: "Our Services", to: "/services" }, { label: service.title }]}
      />
      <JsonLd data={serviceData(service)} />
      {(service.reviewedBy || service.lastReviewed) && (
        <div className="border-b border-gray-200 bg-white">
          <ReviewInfo
            reviewedBy={service.reviewedBy}
            lastReviewed={service.lastReviewed}
            className="mx-auto max-w-[1180px] px-4 py-3 text-xs text-[#1a1a1a]/65 sm:px-6"
          />
        </div>
      )}

      <section className="bg-white py-8 lg:py-10">
        <div className="mx-auto grid max-w-[1180px] gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_380px]">
          <div className="lg:col-start-1">
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={CALL_HREF}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#0d7055] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0a5243]"
              >
                <Phone className="h-4 w-4" /> Call {CALL_DISPLAY}
              </a>
              <a
                href={whatsappLink(service.title)}
                data-service={service.title}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1eb855]"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp us
              </a>
            </div>
            <p className="mt-4 flex gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm leading-6 text-red-800">
              <AlertTriangle className="mt-1 h-4 w-4 shrink-0" />
              <span>
                For chest pain, signs of a stroke, severe breathing trouble or unconsciousness, call{" "}
                <a href="tel:112" className="font-bold underline">112</a> or go to the nearest hospital.
              </span>
            </p>
          </div>

          <div className="lg:sticky lg:top-28 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-lg">
              <h2 className="text-[15px] font-bold text-[#1a1a1a]">Talk to our care team</h2>
              <p className="mt-1 text-sm text-[#1a1a1a]/65">
                Call or WhatsApp us about {service.title.toLowerCase()}, 24×7.
              </p>
              <div className="mt-4 grid gap-2">
                <a
                  href={CALL_HREF}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#0d7055] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0a5243]"
                >
                  <Phone className="h-4 w-4" /> Call {CALL_DISPLAY}
                </a>
                <a
                  href={whatsappLink(service.title)}
                  data-service={service.title}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1eb855]"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp us
                </a>
              </div>
            </div>
          </div>

          <div className="space-y-10 lg:col-start-1">
            {service.price && (
              <div className="rounded-xl border border-gray-200 bg-[#f4f8f6] p-5">
                <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#0d7055]">
                  <IndianRupee className="h-3.5 w-3.5" /> Starting price
                </h2>
                <p className="mt-2 text-[28px] font-bold leading-none tracking-tight">
                  From {formatRupees(service.price.amount)}
                  {service.price.unit && (
                    <span className="ml-1.5 text-sm font-medium text-[#1a1a1a]/60">{service.price.unit}</span>
                  )}
                </p>
                {service.price.note && <p className="mt-2 text-sm text-[#1a1a1a]/70">{service.price.note}</p>}
              </div>
            )}

            {service.included.length > 0 && (
              <div>
                <SectionTitle>What is included</SectionTitle>
                <CheckList items={service.included} />
              </div>
            )}

            {service.suits.length > 0 && (
              <div>
                <SectionTitle>Who it suits</SectionTitle>
                <CheckList items={service.suits} />
              </div>
            )}

            {service.howItWorks.length > 0 && (
              <div>
                <SectionTitle>How it works</SectionTitle>
                <ol className="mt-5 space-y-4">
                  {service.howItWorks.map((step, index) => (
                    <li key={step.title} className="flex gap-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e5f3ef] text-sm font-bold text-[#0d7055]">
                        {index + 1}
                      </span>
                      <div className="pt-1.5">
                        <h3 className="text-[15px] font-bold">{step.title}</h3>
                        <p className="mt-1 text-sm leading-6 text-[#1a1a1a]/70">{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {clinicians.length > 0 && (
              <div>
                <SectionTitle>Clinicians on our team</SectionTitle>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {clinicians.map((doctor) => (
                    <li key={doctor.name} className="rounded-xl border border-gray-200 bg-[#fafbf9] p-4">
                      <div className="text-xs font-bold uppercase tracking-[0.12em] text-[#0d7055]">
                        {doctor.specialtyLabel ?? specialtyLabel[doctor.specialty]}
                      </div>
                      <h3 className="mt-1 text-[15px] font-bold">{doctor.name}</h3>
                      {doctor.designation && <p className="text-sm text-[#1a1a1a]/70">{doctor.designation}</p>}
                      {doctor.qualifications?.length > 0 && (
                        <p className="text-xs text-[#1a1a1a]/60">{doctor.qualifications.join(", ")}</p>
                      )}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/our-doctors"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#0d7055] transition hover:gap-3"
                >
                  See our full clinical team <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {service.faqs.length > 0 && (
        <FaqSection
          title={`${service.title}: frequently asked questions`}
          faqs={service.faqs}
          className="bg-[#f4f8f6]"
        />
      )}

      <section className="bg-white py-10">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
          {related.length > 0 && (
            <>
              <SectionTitle>Related services</SectionTitle>
              <ul className="mt-5 grid gap-3 sm:grid-cols-3">
                {related.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.slug}>
                      <Link
                        to={`/services/${item.slug}`}
                        className="flex h-full items-start gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-[#0d7055]/40 hover:shadow-md"
                      >
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#e5f3ef] text-[#0d7055]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span>
                          <span className="block text-sm font-bold">{item.title}</span>
                          <span className="mt-0.5 block text-xs text-[#1a1a1a]/60">{item.summary}</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
          <Link
            to="/services"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0d7055] transition hover:gap-3"
          >
            See all our home care services <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
