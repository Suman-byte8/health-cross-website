import { useState } from "react";
import HeroSection from "../components/home/HeroSection";
import QuickServicesSection from "../components/home/QuickServicesSection";
import BenefitsSection from "../components/home/BenefitsSection";
import WhyChooseUsBanner from "../components/home/WhyChooseUsBanner";
import ClinicalTeamSection from "../components/home/ClinicalTeamSection";
import MediaCoveragePopup from "../components/home/MediaCoveragePopup";
import VideoTestimonialsSection from "../components/home/VideoTestimonialsSection";
import StatsSection from "../components/home/StatsSection";
import GoogleReviewsSection from "../components/home/GoogleReviewsSection";
import MedicalEquipmentSection from "../components/home/MedicalEquipmentSection";
// Awareness videos: hidden on the home page for now (per client request) —
// re-add the import and the <AwarenessVideosSection /> line below once
// there's content to show.
// import AwarenessVideosSection from "../components/home/AwarenessVideosSection";
import HomeCtaSection from "../components/home/HomeCtaSection";
import Seo from "../components/common/Seo";
import HomeIntroSection from "../components/home/HomeIntroSection";
import FaqSection from "../components/common/FaqSection";
import JsonLd from "../components/blog/JsonLd";
import { absoluteUrl } from "../components/blog/blogUtils";
import { homeFaqs } from "../data/seoContent";
import logo from "../assets/logo.webp";

// Local business details for search engines; must match the footer.
const businessData = () => ({
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  name: "Health Cross Organization",
  description:
    "Home health care services in Kolkata: doctor home visits, nursing services at home, 24 hour elderly care, critical care, physiotherapy and emergency home health care.",
  url: absoluteUrl("/"),
  logo: absoluteUrl(logo),
  image: absoluteUrl(logo),
  telephone: "+91-7439036203",
  email: "care@healthcross.org",
  address: {
    "@type": "PostalAddress",
    streetAddress: "68/44 Jessore Road",
    addressLocality: "Kolkata",
    addressRegion: "West Bengal",
    postalCode: "700074",
    addressCountry: "IN",
  },
  areaServed: { "@type": "City", name: "Kolkata" },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  sameAs: [
    "https://www.facebook.com/HealthCrossHomeHealthCare/",
    "https://www.instagram.com/healthcrosshome/",
  ],
});

export default function Home() {
  const [mediaCoverageOpen, setMediaCoverageOpen] = useState(false);

  return (
    <div className="bg-[#fafbf9] text-[#1a1a1a]">
      <Seo
        title="Home Health Care Services in Kolkata"
        description="Best home care services in Kolkata — doctor home visit, nurse for home care, 24 hour elderly care at home & emergency home health care. Call 74390 36203."
        path="/"
      />
      <JsonLd data={businessData()} />
      <HeroSection />
      <QuickServicesSection />
      <BenefitsSection />
      <WhyChooseUsBanner />
      <ClinicalTeamSection />
      <VideoTestimonialsSection onAutoPopupClose={() => setMediaCoverageOpen(true)} />
      <MediaCoveragePopup
        open={mediaCoverageOpen}
        onClose={() => setMediaCoverageOpen(false)}
      />
      <StatsSection />
      <GoogleReviewsSection />
      <MedicalEquipmentSection />
      {/* <AwarenessVideosSection /> */}
      <HomeIntroSection />
      <FaqSection
        title="Home health care in Kolkata: your questions"
        subtitle="Doctor home visits, nursing, elderly care and emergencies — answered."
        faqs={homeFaqs}
        className="bg-[#f4f8f6]"
      />
      <HomeCtaSection />
    </div>
  );
}
