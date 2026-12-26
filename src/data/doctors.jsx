// Clinical team roster for the specialist directory on the Home page
// (src/components/home/ClinicalTeamSection.jsx).
//
// Client requirements:
// - NO doctor photographs, initials, avatars or silhouettes anywhere. Cards
//   are typography-only.
// - Names, designations, qualifications and experience are exactly as
//   supplied. Unknown fields are left out, never filled with placeholders.
//
// Fields:
// - `name`           required, rendered verbatim.
// - `specialty`      id from `specialties` below. Drives the filter chips and
//                    the uppercase label on the card. `null` = not yet
//                    confirmed; the doctor then appears under "All
//                    Specialists" only, labelled "Clinical Team".
// - `specialtyLabel` optional override for the uppercase card label only
//                    (the doctor still sits under `specialty`'s filter chip).
// - `designation`    optional professional title shown under the name.
// - `qualifications` optional list, shown comma-separated under the title.
// - `hospital`       optional hospital affiliation, as supplied by the client.
// - `serviceArea`    optional home-visit note, as supplied by the client.
// - `experience`     optional experience detail, as supplied by the client.
// - `interest`       optional clinical special interest, as supplied.
//
// CMS note: `doctors` is the future CMS "Doctors" collection in miniature,
// one object per CMS record.

// Order here is the order of the filter chips. A specialty with no doctors
// is hidden automatically. `aliases` are search-only keywords (never shown).
export const specialties = [
  {
    id: "clinical-coordination",
    label: "Clinical Coordinator",
    aliases: ["coordinator", "co-ordinator", "care coordinator"],
  },
  { id: "general-medicine", label: "General Medicine & Critical Care" },
  { id: "pulmonology", label: "Pulmonology", aliases: ["chest medicine", "pulmonologist"] },
  { id: "neurology", label: "Neurology" },
  { id: "cardiology", label: "Cardiology" },
  { id: "nephrology", label: "Nephrology" },
  { id: "gastroenterology", label: "Gastroenterology" },
  { id: "orthopedics", label: "Orthopedic Surgery", aliases: ["orthopaedics", "orthopedic", "orthopaedic", "bone", "joint"] },
  { id: "pediatrics", label: "Pediatrician", aliases: ["pediatrics", "paediatrics", "paediatrician"] },
  {
    id: "gynaecology",
    label: "Gynaecology",
    aliases: ["gynecology", "gynecologist", "obstetrics", "infertility", "ivf"],
  },
  { id: "physiotherapy", label: "Physiotherapy" },
  { id: "dentistry", label: "Dentistry", aliases: ["dental"] },
];

export const doctors = [
  {
    name: "Dr. Priyanka Ghosh",
    specialty: "pulmonology",
    designation: "Pulmonologist",
    qualifications: ["MD Chest Medicine"],
  },
  {
    name: "Dr. Kohena Roy",
    specialty: "pulmonology",
    designation: "Pulmonologist",
    qualifications: ["MD Chest Medicine"],
  },
  {
    name: "Dr. Subhendu Mallick",
    specialty: "pulmonology",
    designation: "Associate Consultant Pulmonologist",
    qualifications: ["MBBS", "MD (Respiratory Medicine)"],
    hospital: "Calcutta Heart Clinic and Hospital",
  },
  {
    name: "Dr. Inayet Kabir",
    specialty: "clinical-coordination",
    designation: "Critical Care Clinical Coordinator",
  },
  {
    name: "Dr. Sumalay Kar",
    specialty: "general-medicine",
    specialtyLabel: "General Physician",
    designation: "Senior Consultant Physician",
    qualifications: [
      "M.B.B.S. (Cal)",
      "Post Graduate Diploma in Diabetic Management (Middlesex University)",
    ],
  },
  {
    name: "Dr. Ashik Ikbal",
    specialty: "general-medicine",
    designation: "Critical Care Expert",
    qualifications: ["MBBS", "MD", "CCEBDM"],
    serviceArea: "Home Visit Expert",
  },
  {
    name: "Dr. Sayantan Debnath",
    specialty: "general-medicine",
    specialtyLabel: "General Physician",
    designation: "General Physician",
    qualifications: ["MBBS", "MD", "CCEBDM", "MRCP 1"],
  },
  {
    name: "Dr. Santanu Biswas",
    specialty: "general-medicine",
    specialtyLabel: "General Physician",
    designation: "General Physician",
    qualifications: ["MBBS", "MRCP 1"],
    interest: "Special interest in critical care",
  },
  {
    name: "Dr. Rupam Paul",
    specialty: "general-medicine",
    specialtyLabel: "General Physician",
    designation: "General Physician",
    hospital: "Fortis Hospital",
    serviceArea: "Home Visit Expert",
  },
  {
    name: "Dr. Pushan Bhattacharyya",
    specialty: "general-medicine",
    specialtyLabel: "General Physician",
    designation: "General Physician",
    qualifications: ["MBBS"],
    interest: "Good In Pain Management",
    experience: "Ex RMO Narayana Memorial Hospital",
    hospital: "Now Attached With HINDUSTAN HEALTH POINT",
  },
  {
    name: "Dr. Joydeep Ghosh",
    specialty: "neurology",
    designation: "Consultant Physician & Neurologist",
    qualifications: [
      "M.B.B.S (N.R.S. Med. College)",
      "M.D (Gen. Med., MCK)",
      "DM (NEUROLOGY), BIN SSKM",
    ],
    interest: "Special Interest in Rheumatology",
  },
  {
    name: "Dr. Subhadeep Gupta",
    specialty: "neurology",
    designation: "Senior Consultant",
    qualifications: ["DM (Neuro)"],
  },
  {
    name: "Dr. Indranil Basak",
    specialty: "cardiology",
    designation: "Cardiologist",
    qualifications: ["DM (Cardiology)"],
  },
  { name: "Dr. Kity Sarkar", specialty: "nephrology", designation: "DM Nephro" },
  { name: "Dr. Anirban Palit", specialty: "nephrology", designation: "DM Nephro" },
  { name: "Dr. Shahid Aziz", specialty: "gastroenterology", designation: "DM Gastro" },
  {
    name: "DR. Arka Chatterjee",
    specialty: "orthopedics",
    designation: "Orthopedic surgeon",
    qualifications: ["M.S(Orthopedics)"],
  },
  { name: "Dr. Neha Shabnam", specialty: "dentistry", designation: "Consultant Dentist" },
  { name: "Dr. Priyadarshini Sannigrahi", specialty: "pediatrics", designation: "MD Pedia" },
  {
    name: "Dr. Oindrila Mondal",
    specialty: "gynaecology",
    designation: "Consultant Obstetrician and Gynaecologist",
    qualifications: [
      "MBBS",
      "DGO",
      "FMAS",
      "Diploma in Obstetrics & Gynaecology (Calcutta Medical College)",
      "Fellowship in Minimal Access Surgery (AMASI)",
    ],
    interest:
      "High-Risk Pregnancy, Infertility Management, Gynaecological Endoscopy, Adolescent Gynaecology, Menopause care",
  },
  {
    name: "Dr. Khooshboo Agarwal",
    specialty: "gynaecology",
    designation: "Gynaecologist",
    qualifications: ["MBBS", "MS (O & G)", "Trained in Infertility & IVF"],
  },
  {
    name: "Anirban Kapri",
    specialty: "physiotherapy",
    designation: "Physiotherapist",
    qualifications: ["DPT (RG KAR) (SMFWB)", "BPT ( CAEHS) (UPSMF)"],
    experience: "10 years of experience",
  },
  {
    name: "Jayeeta Ghosh",
    specialty: "physiotherapy",
    designation: "Physiotherapist",
    qualifications: ["BPT (Physiotherapy)"],
  },
];

// Non-clinical management staff. Shown in their own panel below the directory
// and deliberately kept out of the specialty filters (not a medical specialty).
export const managementTeam = [
  { name: "Biki Saha", role: "Executive Marketing Manager" },
];
