import PricingSection from "../components/home/PricingSection";
import Seo from "../components/common/Seo";
import PageHeader from "../components/common/PageHeader";
import JsonLd from "../components/blog/JsonLd";
import { plansData } from "../data/homeData";
import { absoluteUrl, orgRef } from "../siteConfig";

// One schema.org Offer per plan, from the prices shown on the page (monthly).
const planOffers = () => ({
  "@context": "https://schema.org",
  "@graph": plansData.map((plan) => {
    const price = Number(plan.price.replace(/[^\d]/g, ""));
    return {
      "@type": "Offer",
      name: plan.name.replace(/\b\w+/g, (w) => w[0] + w.slice(1).toLowerCase()),
      price,
      priceCurrency: "INR",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price,
        priceCurrency: "INR",
        billingDuration: "P1M",
        unitText: "month",
      },
      url: absoluteUrl("/subscription"),
      offeredBy: orgRef,
    };
  }),
});

export default function Subscription() {
  return (
    <div className="bg-[#fafbf9] text-[#1a1a1a]">
      <Seo
        title="Subscription Plans"
        description="Transparent, verified home healthcare subscription plans from Health Cross Organization — Care Plus and Premium Priority, with no hidden fees."
        path="/subscription"
      />
      <PageHeader
        title="Subscription Plans"
        description="Care Plus and Premium Priority home healthcare plans, with no hidden fees."
        crumbs={[{ label: "Subscription Plans" }]}
      />
      <JsonLd data={planOffers()} />
      <PricingSection />
    </div>
  );
}
