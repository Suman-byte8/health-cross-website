import ClinicalTeamSection from "../components/home/ClinicalTeamSection";
import Seo from "../components/common/Seo";
import PageHeader from "../components/common/PageHeader";
import JsonLd from "../components/blog/JsonLd";
import { doctors, specialties } from "../data/doctors";
import { absoluteUrl, orgRef } from "../siteConfig";

const specialtyLabel = Object.fromEntries(specialties.map((s) => [s.id, s.label]));

// One schema.org Person per clinician, with exactly the details shown on
// the cards: name, job title and qualifications as supplied.
const clinicianData = () => ({
  "@context": "https://schema.org",
  "@graph": doctors.map((doctor) => ({
    "@type": "Person",
    name: doctor.name,
    jobTitle: doctor.designation || doctor.specialtyLabel || specialtyLabel[doctor.specialty] || "Clinical Team",
    ...(doctor.qualifications?.length > 0 && { hasCredential: doctor.qualifications.map((name) => ({ "@type": "EducationalOccupationalCredential", name })) }),
    worksFor: orgRef,
    url: absoluteUrl("/our-doctors"),
  })),
});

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
      <JsonLd data={clinicianData()} />
      <ClinicalTeamSection />
    </div>
  );
}
