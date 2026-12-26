// Per-service page content for /services/<slug>, in one place.
//
// Every field is optional and every service starts empty: a section with no
// content is not shown, so the page looks exactly as before until real,
// client-confirmed content is added here. Never fill a field with
// placeholder text, guessed prices or unverified medical claims; the build
// refuses pages containing "[placeholder]"-style text.
//
// Fields (all optional):
//   intro         paragraphs shown under "About this service":
//                   ["First paragraph.", "Second paragraph."]
//   howItWorks    steps, in order, shown under "How it works":
//                   [{ title: "Call or WhatsApp us", text: "Tell us ..." }]
//                 (a plain string works too, for a step with no title)
//   price         { amount: 999, unit: "per visit", note: "Travel extra." }
//                 amount is a number in rupees; unit and note are optional.
//                 Also published as an Offer in the page's Service JSON-LD.
//   faqs          [{ q: "Question?", a: "Answer." }]
//                 Replaces the general services FAQs on this page. The FAQ
//                 JSON-LD is built from the same list, so it always matches
//                 what the visitor sees.
//   reviewedBy    name of the clinician who reviewed the page; shown as
//                 "Reviewed by <name>" under the page title.
//   lastReviewed  date of that review, e.g. "December 26, 2026"; shown as
//                 "Last reviewed <date>".
//
// A key that isn't a real service slug fails the build (scripts/prerender.mjs).
export const serviceDetails = {
  "elder-care-at-home": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
    reviewedBy: "",
    lastReviewed: "",
  },
  "critical-care-setup": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
    reviewedBy: "",
    lastReviewed: "",
  },
  "physiotherapy-at-home": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
    reviewedBy: "",
    lastReviewed: "",
  },
  "doctor-home-visit": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
    reviewedBy: "",
    lastReviewed: "",
  },
  "doctor-on-call": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
    reviewedBy: "",
    lastReviewed: "",
  },
  "emergency-home-care": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
    reviewedBy: "",
    lastReviewed: "",
  },
  "nursing-care": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
    reviewedBy: "",
    lastReviewed: "",
  },
  "medical-attendant": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
    reviewedBy: "",
    lastReviewed: "",
  },
  "portable-oxygen-support": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
    reviewedBy: "",
    lastReviewed: "",
  },
  "cpap-bipap-ventilation": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
    reviewedBy: "",
    lastReviewed: "",
  },
  "critical-care-technologist": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
    reviewedBy: "",
    lastReviewed: "",
  },
  "ecg-holter-at-home": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
    reviewedBy: "",
    lastReviewed: "",
  },
  "ncv-emg": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
    reviewedBy: "",
    lastReviewed: "",
  },
  "eeg": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
    reviewedBy: "",
    lastReviewed: "",
  },
  "uroflowmetry": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
    reviewedBy: "",
    lastReviewed: "",
  },
  "home-blood-collection": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
    reviewedBy: "",
    lastReviewed: "",
  },
  "hospital-bed-support": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
    reviewedBy: "",
    lastReviewed: "",
  },
  "physiotherapy": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
    reviewedBy: "",
    lastReviewed: "",
  },
  "ambulance-service": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
    reviewedBy: "",
    lastReviewed: "",
  },
  "portable-x-ray": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
    reviewedBy: "",
    lastReviewed: "",
  },
  "medical-procedures": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
    reviewedBy: "",
    lastReviewed: "",
  },
  "drug-administration": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
    reviewedBy: "",
    lastReviewed: "",
  },
};
