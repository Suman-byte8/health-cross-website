import serviceImg1 from '../assets/service-image-1.webp'
import serviceImg2 from '../assets/service-image-2.webp'
import serviceImg3 from '../assets/service-image-3.webp'

import {
  Activity,
  Ambulance,
  Airplay,
  Bed,
  Brain,
  BriefcaseMedical,
  ClipboardList,
  Clock3,
  Droplets,
  GraduationCap,
  Heart,
  HeartHandshake,
  HeartPulse,
  PersonStanding,
  Phone,
  Scan,
  Siren,
  SlidersHorizontal,
  Stethoscope,
  Syringe,
  TestTube,
  UserCog,
  Users,
  Wind,
} from "lucide-react";

export const heroWords = ["Care", "Should", "Feel", "Close", "to", "Home."];

export const benefitsData = [
  {
    icon: Phone,
    label: "24/7 Helpline",
    text: "Urgent care coordination and emergency response.",
  },
  {
    icon: GraduationCap,
    label: "Clinical Experts",
    text: "MD physicians and licensed therapists with verified credentials.",
  },
  {
    icon: HeartPulse,
    label: "Comprehensive Care",
    text: "Doctor visits, diagnostics and rehab delivered at home.",
  },
];

// The top "Care services" cards on /services. `slug` gives each its own URL
// (/services/<slug>), like serviceGridData below; slugs must not clash.
export const serviceCardsData = [
  {
    slug: "elder-care-at-home",
    image:serviceImg1,
    badge: "Elder Care",
    title: "Elder Care at Home",
    description:
      "24 hour elderly care at home — daily assistance, medication support and companionship for seniors.",
    icon: Users,
    highlights: ["Daily living assistance", "Medication support", "Companionship for seniors"],
  },
  {
    slug: "critical-care-setup",
    image:serviceImg2,
    badge: "Critical Care",
    title: "Critical Care Setup",
    description:
      "ICU-at-home with monitoring, ventilator support and specialist nurses.",
    icon: Activity,
    highlights: ["Continuous monitoring", "Ventilator support", "Specialist nurses"],
  },
  {
    // Same page as the grid's "Physiotherapy" (/services/physiotherapy);
    // the old /services/physiotherapy-at-home URL redirects there.
    slug: "physiotherapy",
    image:serviceImg3,
    badge: "Physiotherapy",
    title: "Physiotherapy at Home",
    description: "Rehab and mobility support tailored to recovery goals.",
    icon: PersonStanding,
    highlights: ["Rehabilitation therapy", "Mobility support", "Tailored to recovery goals"],
  },
];

export const aboutItemsData = [
  {
    icon: ClipboardList,
    label: "Personalized Care Plans",
    description:
      "Tailored to medical history, lifestyle and family preferences.",
  },
  {
    icon: GraduationCap,
    label: "Experienced Professionals",
    description: "Doctors, nurses and therapists with verified qualifications.",
  },
  {
    icon: Clock3,
    label: "Reliable Support, Anytime",
    description: "24/7 helpline, WhatsApp coordination and rapid response.",
  },
  {
    icon: SlidersHorizontal,
    label: "Flexible Options",
    description: "Hourly, daily, monthly and subscription plans.",
  },
  {
    icon: HeartHandshake,
    label: "Quality Coordination",
    description: "One coordinator, regular updates and family counselling.",
  },
];

export const plansData = [
  {
    name: "CARE PLUS",
    tag: "Enhanced Care",
    price: "₹3,999",
    description: "Billed monthly • Cancel anytime",
    features: [
      "Nurse home visit for vitals check-up — 2 times a month",
      "Doctor home visit — 1 time a month",
      "Dedicated care co-ordinator for end-to-end support",
      "On-call medical assistance & care guidance, 24×7",
      "Personalised nutrition & lifestyle counselling",
      "Free medicine home delivery on orders above ₹3,000",
      "Free home sample collection for lab tests",
      "Member pricing on lab tests & diagnostics",
      "Up to 35% savings on blood & blood components",
      "Up to 22% savings on prescribed medicines",
    ],
    action: "Choose Care Plus",
    caption: "For families who want round-the-clock backup on call",
  },
  {
    name: "PREMIUM PRIORITY",
    tag: "All-Inclusive Care",
    price: "₹6,999",
    description: "Includes a complimentary annual full-body health check-up",
    features: [
      "Nurse home visit for vitals check-up — 4 times a month",
      "Doctor home visit — twice a month (1 general physician + 1 specialist)",
      "Dedicated priority care co-ordinator with comprehensive support",
      "On-call medical assistance & clinical guidance, 24×7",
      "Personalised nutrition & wellness management plan",
      "Free medicine home delivery on orders above ₹3,000",
      "Free home sample collection for lab tests",
      "Up to 30% off on lab tests & diagnostics",
      "Up to 35% savings on blood & blood components",
      "Up to 22% savings on prescribed medicines",
      "Annual comprehensive full-body health check-up — complimentary",
    ],
    action: "Choose Premium Priority",
    highlight: true,
    caption: "Our most complete plan, with a dedicated co-ordinator",
  },
];

// Clinical team roster now lives in `src/data/doctors.jsx` (no photos, per
// client requirement) and is consumed by the Clinical Team section directly.

export const statsData = [
  { value: "10,000+", label: "Patients served" },
  { value: "70+", label: "Professionals" },
  { value: "2,500+", label: "Home visits" },
  { value: "3+", label: "Years excellence" },
];

// `slug` is the service's own URL: /services/<slug> is that service's page
// (src/pages/ServicePage.jsx). Keep slugs stable once live; a page that is
// retired or merged needs an entry in legacyServiceSlugs and a 301 in
// public/.htaccess and public/_redirects.
export const serviceGridData = [
  {
    icon: Stethoscope,
    slug: "doctor-home-visit",
    title: "Doctor Home Visit",
    desc: "Doctor on call for home visits across Kolkata — consultation at your doorstep.",
  },
  {
    icon: Siren,
    slug: "emergency-home-care",
    title: "24×7 Emergency Home Care",
    desc: "Emergency home health care — rapid medical response at home, any hour of the day or night.",
  },
  {
    icon: HeartPulse,
    slug: "nursing-care",
    title: "24×7 Nursing Care",
    desc: "Nurse for home care in Kolkata — round-the-clock nursing, including post-surgery care.",
  },
  {
    icon: UserCog,
    slug: "medical-attendant",
    title: "24×7 Medical Attendant",
    desc: "Trained caretaker for elderly people and patients, day and night.",
  },
  {
    icon: Wind,
    slug: "portable-oxygen-support",
    title: "Portable Oxygen Support",
    desc: "Oxygen therapy anywhere, anytime.",
  },
  {
    icon: Airplay,
    slug: "cpap-bipap-ventilation",
    title: "CPAP / BiPAP & Ventilation",
    desc: "Advanced breathing assistance for critical care.",
  },
  {
    icon: Activity,
    slug: "critical-care-technologist",
    title: "24×7 Critical Care Technologist",
    desc: "Expert critical care monitoring round the clock.",
  },
  {
    icon: Heart,
    slug: "ecg-holter-at-home",
    title: "ECG & Holter at Home",
    desc: "Convenient heart monitoring from your home.",
  },
  {
    icon: Scan,
    slug: "ncv-emg",
    title: "NCV / EMG",
    desc: "Fast and accurate nerve and muscle testing at home.",
  },
  {
    icon: Brain,
    slug: "eeg",
    title: "EEG",
    desc: "Safe and accurate brain wave monitoring at home.",
  },
  {
    icon: Droplets,
    slug: "uroflowmetry",
    title: "Uroflowmetry",
    desc: "Quick and simple urinary flow testing at home.",
  },
  {
    icon: TestTube,
    slug: "home-blood-collection",
    title: "Home Blood Collection",
    desc: "Hassle-free blood tests done at your home.",
  },
  {
    icon: Bed,
    slug: "hospital-bed-support",
    title: "Hospital Bed Support",
    desc: "Easy and reliable hospital bed setup at home.",
  },
  {
    icon: PersonStanding,
    slug: "physiotherapy",
    title: "Physiotherapy",
    desc: "Expert therapy to improve mobility and recovery at home.",
  },
  {
    icon: Ambulance,
    slug: "ambulance-service",
    title: "Ambulance Service",
    desc: "Quick and safe patient transport.",
  },
  {
    icon: Scan,
    slug: "portable-x-ray",
    title: "Portable X-Ray",
    desc: "Home X-ray service for quick and accurate diagnosis.",
  },
  // Services with `subServices` are categories: the Services page shows them
  // as wider cards listing every procedure they cover.
  {
    icon: BriefcaseMedical,
    slug: "medical-procedures",
    title: "Medical Procedures",
    desc: "Clinical procedures and post-surgery care performed safely at home by trained professionals.",
    subServices: [
      "Urinary Catheterization",
      "Ryle's Tube Insertion",
      "Central Venous Line",
      "I.V. Cannulation",
      "Surgical Dressing",
      "Wound Repair (Suturing / Stapling)",
      "Tracheostomy Care",
      "Colostomy Care",
      "Chest Drain Care",
      "Abdominal Paracentesis (Ascitic Fluid Tapping)",
      "Thoracic Paracentesis (Pleural Fluid Tapping)",
    ],
  },
  {
    icon: Syringe,
    slug: "drug-administration",
    title: "Drug Administration",
    desc: "Injection at home service — injections, infusions and transfusions given safely at home.",
    subServices: [
      "I.V. or I.M. Injection",
      "I.V. Antibiotics",
      "I.V. 20% Albumin Infusion",
      "Blood Transfusion",
      "Erythropoietin Injection",
      "I.V. Iron Injection",
      "I.V. Normal Saline or Dextrose Infusion",
    ],
  },
];

// Old service URLs that moved: /services/<old> redirects to /services/<new>.
export const legacyServiceSlugs = {
  "injection-pushing": "drug-administration",
  // Merged into overlapping pages.
  "doctor-on-call": "doctor-home-visit",
  "physiotherapy-at-home": "physiotherapy",
};
