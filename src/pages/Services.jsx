import { Navigate, useParams } from "react-router-dom";
import CareServicesSection from "../components/home/CareServicesSection";
import ServicesGrid from "../components/home/ServicesGrid";
import Seo from "../components/common/Seo";
import PageHeader from "../components/common/PageHeader";
import { legacyServiceSlugs, serviceGridData } from "../data/homeData";

// Rendered for both /services and /services/:serviceSlug. A service URL
// (e.g. /services/doctor-home-visit) shows this same page and scrolls to that
// service's card in the grid; an unknown slug falls back to the grid.
export default function Services() {
  const { serviceSlug } = useParams();
  const service = serviceSlug
    ? serviceGridData.find((s) => s.slug === serviceSlug)
    : null;

  if (serviceSlug && legacyServiceSlugs[serviceSlug]) {
    return <Navigate to={`/services/${legacyServiceSlugs[serviceSlug]}`} replace />;
  }

  if (serviceSlug && !service) {
    return <Navigate to="/services#services-grid" replace />;
  }

  return (
    <div className="bg-[#fafbf9] text-[#1a1a1a]">
      {service ? (
        <Seo
          title={service.title.replace(/\d+\s*[×x]\s*\d+\s*/, "")}
          description={`${service.desc} Book ${service.title} with Health Cross Organization in Kolkata.`}
          path={`/services/${service.slug}`}
        />
      ) : (
        <Seo
          title="Our Services"
          description="Explore Health Cross Organization's home healthcare services in Kolkata — elder care, critical care, physiotherapy, nursing, diagnostics and more, delivered at your doorstep."
          path="/services"
        />
      )}
      <PageHeader
        title="Our Services"
        description="Elder care, critical care, physiotherapy, nursing, diagnostics and more, delivered at your doorstep."
        crumbs={[{ label: "Our Services" }]}
      />
      <CareServicesSection />
      <ServicesGrid activeSlug={service?.slug} />
    </div>
  );
}
