import ClinicalTeamSection from "../components/home/ClinicalTeamSection";
import Seo from "../components/common/Seo";
import PageHeader from "../components/common/PageHeader";

// /our-doctors: the clinical team directory, from the same roster as the
// home page (src/data/doctors.jsx). Names, designations and qualifications
// are shown exactly as supplied by the client.
export default function OurDoctors() {
  return (
    <div className="bg-[#fafbf9] text-[#1a1a1a]">
      <Seo
        title="Our Doctors and Clinical Team"
        description="The doctors, specialists and physiotherapists on the Health Cross clinical team for home visits and consultations in Kolkata."
        path="/our-doctors"
      />
      <PageHeader
        title="Our doctors and clinical team"
        description="General physicians, specialists and physiotherapists who support Health Cross home care in Kolkata."
        crumbs={[{ label: "Our Doctors" }]}
      />
      <ClinicalTeamSection />
    </div>
  );
}
