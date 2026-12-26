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
//
// A key that isn't a real service slug fails the build (scripts/prerender.mjs).
export const serviceDetails = {
  "elder-care-at-home": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
  },
  "critical-care-setup": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
  },
  "physiotherapy-at-home": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
  },
  "doctor-home-visit": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
  },
  "doctor-on-call": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
  },
  "emergency-home-care": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
  },
  "nursing-care": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
  },
  "medical-attendant": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
  },
  "portable-oxygen-support": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
  },
  "cpap-bipap-ventilation": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
  },
  "critical-care-technologist": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
  },
  "ecg-holter-at-home": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
  },
  "ncv-emg": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
  },
  "eeg": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
  },
  "uroflowmetry": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
  },
  "home-blood-collection": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
  },
  "hospital-bed-support": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
  },
  "physiotherapy": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
  },
  "ambulance-service": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
  },
  "portable-x-ray": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
  },
  "medical-procedures": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
  },
  "drug-administration": {
    intro: [],
    howItWorks: [],
    price: null,
    faqs: [],
  },
};
