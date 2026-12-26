import { Navigate, useParams } from "react-router-dom";
import CareServicesSection from "../components/home/CareServicesSection";
import ServicesGrid from "../components/home/ServicesGrid";
import Seo from "../components/common/Seo";
import PageHeader from "../components/common/PageHeader";
import FaqSection from "../components/common/FaqSection";
import NotFound from "./NotFound";
import ServicePage from "./ServicePage";
import { servicesFaqs } from "../data/seoContent";
import { legacyServiceSlugs } from "../data/homeData";
import { serviceSlugs } from "../data/services";

// /services lists every service; /services/<slug> is that service's own
// page (ServicePage). Retired or merged slugs redirect (the server answers
// those URLs with a 301 first; this covers in-app navigation), and an
// unknown slug is a 404 page.
export default function Services() {
  const { serviceSlug } = useParams();

  if (serviceSlug && legacyServiceSlugs[serviceSlug]) {
    return <Navigate to={`/services/${legacyServiceSlugs[serviceSlug]}`} replace />;
  }
  if (serviceSlug) {
    return serviceSlugs.includes(serviceSlug) ? (
      <ServicePage key={serviceSlug} slug={serviceSlug} />
    ) : (
      <NotFound />
    );
  }

  return (
    <div className="bg-[#fafbf9] text-[#1a1a1a]">
      <Seo
        title="Home Care Services in Kolkata"
        description="Home care services in Kolkata: doctor on call for home visits, nursing services at home, injection at home, post-surgery and elderly care. Response in ~30 mins."
        path="/services"
      />
      <PageHeader
        eyebrow="Our Services"
        title="Home Care Services in Kolkata"
        description="Doctor home visits, 24×7 nursing, elderly care, critical care, physiotherapy and diagnostics: home health care services in Kolkata, delivered at your doorstep."
        crumbs={[{ label: "Our Services" }]}
      />
      <CareServicesSection />
      <ServicesGrid />
      <FaqSection
        title="Home care services: frequently asked questions"
        subtitle="Post-surgery care, injections at home, elderly caretakers and more."
        faqs={servicesFaqs}
        className="bg-[#f4f8f6]"
      />
    </div>
  );
}
