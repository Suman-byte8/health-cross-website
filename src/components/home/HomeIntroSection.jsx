import { Link } from "react-router-dom";
import SectionHeading from "../common/SectionHeading";

// Short, search-focused introduction to the homepage. Each key phrase links
// to the matching service URL so visitors (and search engines) can go
// straight to that service.
const linkClass = "font-semibold text-[#0d7055] underline decoration-[#0d7055]/30 underline-offset-2 transition hover:decoration-[#0d7055]";

const HomeIntroSection = () => (
  <section className="bg-white py-10 lg:py-12">
    <div className="mx-auto max-w-[860px] px-4 sm:px-6">
      <SectionHeading
        eyebrow="HEALTH CROSS HOME HEALTH CARE"
        title="Trusted home health care in Kolkata"
      />
      <div className="mt-6 space-y-4 text-center text-sm leading-7 text-[#1a1a1a]/70 sm:text-[15px]">
        <p>
          Health Cross home health care brings hospital-quality treatment to
          your family's doorstep. From a{" "}
          <Link to="/services/doctor-home-visit" className={linkClass}>doctor home visit in Kolkata</Link>{" "}
          to round-the-clock{" "}
          <Link to="/services/nursing-care" className={linkClass}>nursing services at home</Link>,
          we coordinate every part of health care at home through one care
          team, so your loved one can recover in familiar surroundings.
        </p>
        <p>
          Families choose us as one of the best home care services in Kolkata
          for{" "}
          <Link to="/services/elder-care-at-home" className={linkClass}>24 hour elderly care at home</Link>,
          a trained{" "}
          <Link to="/services/medical-attendant" className={linkClass}>caretaker for elderly people</Link>,
          post-surgery care,{" "}
          <Link to="/services/drug-administration" className={linkClass}>injection at home</Link>{" "}
          and{" "}
          <Link to="/services/emergency-home-care" className={linkClass}>emergency home health care</Link>.
          Every home medical service is delivered by verified doctors, nurses
          and therapists and coordinated through a single point of contact.
        </p>
      </div>
    </div>
  </section>
);

export default HomeIntroSection;
