import { useEffect } from "react";
import { Navigate, useParams } from "react-router-dom";
import CareServicesSection from "../components/home/CareServicesSection";
import ServicesGrid from "../components/home/ServicesGrid";
import Seo from "../components/common/Seo";
import PageHeader from "../components/common/PageHeader";
import NotFound from "./NotFound";
import FaqSection from "../components/common/FaqSection";
import JsonLd from "../components/blog/JsonLd";
import ServiceDetails from "../components/services/ServiceDetails";
import ReviewInfo from "../components/common/ReviewInfo";
import LeadForm from "../components/common/LeadForm";
import { reviewSchema } from "../components/blog/blogUtils";
import { servicesFaqs } from "../data/seoContent";
import { serviceDetails } from "../data/serviceDetails";
import { SITE_NAME, absoluteUrl } from "../siteConfig";
import {
  legacyServiceSlugs,
  serviceCardsData,
  serviceGridData,
} from "../data/homeData";

// Every service with its own URL: the top care cards and the grid cards.
const findService = (slug) => {
  const card = serviceCardsData.find((s) => s.slug === slug);
  if (card) return { slug, title: card.title, desc: card.description };
  const item = serviceGridData.find((s) => s.slug === slug);
  return item ? { slug, title: item.title, desc: item.desc } : null;
};

// schema.org Service for one service page, from the same data the page
// shows. An Offer is only included when a real price is filled in; review
// details (reviewedBy, lastReviewed) go on the page's WebPage entry.
const serviceData = (service, details) => {
  const url = absoluteUrl(`/services/${service.slug}`);
  const review = reviewSchema(details);
  const serviceEntry = serviceSchema(service, details, url);
  return Object.keys(review).length > 0
    ? [serviceEntry, { "@context": "https://schema.org", "@type": "WebPage", url, name: service.title, ...review }]
    : serviceEntry;
};

const serviceSchema = (service, details, url) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: service.title,
  serviceType: service.title,
  description: service.desc,
  url,
  areaServed: { "@type": "City", name: "Kolkata" },
  provider: {
    "@type": "MedicalBusiness",
    name: SITE_NAME,
    url: absoluteUrl("/"),
    telephone: "+91-7439036203",
  },
  ...(typeof details.price?.amount === "number" && {
    offers: {
      "@type": "Offer",
      price: details.price.amount,
      priceCurrency: "INR",
      ...(details.price.unit && { description: details.price.unit }),
    },
  }),
});

// Rendered for both /services and /services/:serviceSlug. A service URL
// (e.g. /services/doctor-home-visit) shows this same page, scrolls to that
// service's card and highlights it; an unknown slug is a 404 page.
export default function Services() {
  const { serviceSlug } = useParams();
  const service = serviceSlug ? findService(serviceSlug) : null;
  const activeSlug = service?.slug;
  const details = (service && serviceDetails[service.slug]) || {};
  // A service's own FAQs replace the general ones on its page; either way
  // the FAQ JSON-LD is built from exactly the FAQs shown.
  const ownFaqs = details.faqs?.length > 0 ? details.faqs : null;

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

  if (serviceSlug && legacyServiceSlugs[serviceSlug]) {
    return <Navigate to={`/services/${legacyServiceSlugs[serviceSlug]}`} replace />;
  }

  if (serviceSlug && !service) {
    return <NotFound />;
  }

  return (
    <div className="bg-[#fafbf9] text-[#1a1a1a]">
      {service ? (
        <Seo
          title={`${service.title.replace(/\d+\s*[×x]\s*\d+\s*/, "")} in Kolkata`}
          description={`${service.desc} Book ${service.title} with Health Cross Organization in Kolkata.`}
          path={`/services/${service.slug}`}
        />
      ) : (
        <Seo
          title="Home Care Services in Kolkata"
          description="Home care services in Kolkata: doctor on call for home visits, nursing services at home, injection at home, post-surgery and elderly care. Response in ~30 mins."
          path="/services"
        />
      )}
      {/* Each service URL gets its own H1 ("Doctor Home Visit in Kolkata"). */}
      <PageHeader
        eyebrow="Our Services"
        title={service ? `${service.title} in Kolkata` : "Home Care Services in Kolkata"}
        description={
          service
            ? service.desc
            : "Doctor home visits, 24×7 nursing, elderly care, critical care, physiotherapy and diagnostics: home health care services in Kolkata, delivered at your doorstep."
        }
        crumbs={
          service
            ? [{ label: "Our Services", to: "/services" }, { label: service.title }]
            : [{ label: "Our Services" }]
        }
      />
      {service && <JsonLd data={serviceData(service, details)} />}
      {service && (details.reviewedBy || details.lastReviewed) && (
        <div className="border-b border-gray-200 bg-white">
          <ReviewInfo
            reviewedBy={details.reviewedBy}
            lastReviewed={details.lastReviewed}
            className="mx-auto max-w-[1180px] px-4 py-3 text-xs text-[#1a1a1a]/65 sm:px-6"
          />
        </div>
      )}
      {service && (
        <div className="bg-[#f4f8f6] py-8">
          <LeadForm
            service={service.title}
            question={{
              label: "When do you need care to start?",
              options: ["Today", "In the next few days", "Planning ahead"],
            }}
            className="mx-auto max-w-[560px]"
          />
        </div>
      )}
      {service && <ServiceDetails title={service.title} details={details} />}
      <CareServicesSection activeSlug={activeSlug} />
      <ServicesGrid activeSlug={activeSlug} />
      {ownFaqs ? (
        <FaqSection
          title={`${service.title}: frequently asked questions`}
          faqs={ownFaqs}
          className="bg-[#f4f8f6]"
        />
      ) : (
        <FaqSection
          title="Home care services: frequently asked questions"
          subtitle="Post-surgery care, injections at home, elderly caretakers and more."
          faqs={servicesFaqs}
          className="bg-[#f4f8f6]"
        />
      )}
    </div>
  );
}
