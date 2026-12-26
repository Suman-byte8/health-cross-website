import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Stethoscope } from "lucide-react";
import AboutSection from "../components/home/AboutSection";
import Seo from "../components/common/Seo";
import PageHeader from "../components/common/PageHeader";
import { doctors } from "../data/doctors";

// The About page uses only facts already published by the client. The
// medical lead, staff checks, areas served and registration details are
// added here once the client supplies them.
export default function About() {
  return (
    <div className="bg-[#fafbf9] text-[#1a1a1a]">
      <Seo
        title="About Us"
        description="Learn about Health Cross Organization — Kolkata's trusted home healthcare provider, combining clinical rigor with compassionate, personalized care."
        path="/about"
      />
      <PageHeader
        title="About Us"
        description="Kolkata's trusted home healthcare provider, combining clinical rigor with compassionate, personalized care."
        crumbs={[{ label: "About Us" }]}
      />
      <AboutSection />
      <section className="bg-[#f4f8f6] py-10 lg:py-12">
        <div className="mx-auto grid max-w-[1180px] gap-5 px-4 sm:px-6 md:grid-cols-2">
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#e5f3ef] text-[#0d7055]">
              <Stethoscope className="h-5 w-5" />
            </span>
            <h2 className="mt-4 text-xl font-bold">Our clinical team</h2>
            <p className="mt-2 text-sm leading-6 text-[#1a1a1a]/70">
              {doctors.length} doctors, specialists and physiotherapists are listed on our clinical
              team, from general medicine to neurology, cardiology and paediatrics.
            </p>
            <Link
              to="/our-doctors"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#0d7055] transition hover:gap-3"
            >
              Meet our doctors <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#e5f3ef] text-[#0d7055]">
              <MapPin className="h-5 w-5" />
            </span>
            <h2 className="mt-4 text-xl font-bold">Where we work</h2>
            <p className="mt-2 text-sm leading-6 text-[#1a1a1a]/70">
              We arrange home health care in Kolkata, coordinated from our office at 68/44 Jessore
              Road, Kolkata 700074.
            </p>
            <Link
              to="/contact"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#0d7055] transition hover:gap-3"
            >
              Contact us <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
