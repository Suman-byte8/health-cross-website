// Privacy Policy and Terms of Use.
//
// DRAFTS FOR THE CLIENT'S LEGAL REVIEW. They describe only what the website
// actually does today (the lead form, Google Sheets, email to the care team,
// WhatsApp and phone links, Google Tag Manager, Google Analytics and Google
// Ads tags). They do not state a retention period, a grievance officer,
// governing law or any commitment the client has not confirmed.
//
// While `approved` is false the page shows a "Draft" notice, is marked
// noindex and is left out of sitemap.xml. After legal review, edit the text,
// fill in `lastUpdated` (YYYY-MM-DD) and set `approved: true`.

export const legalPages = {
  privacy: {
    path: "/privacy",
    title: "Privacy Policy",
    description:
      "How Health Cross Organization uses the details you share through this website: the callback form, phone calls and WhatsApp.",
    approved: false,
    lastUpdated: "",
    sections: [
      {
        heading: "Who we are",
        body: [
          "This website is run by Health Cross Organization, a home health care provider in Kolkata. Contact us at care@healthcross.org or by calling 74390 36203.",
        ],
      },
      {
        heading: "What we collect through the callback form",
        body: [
          "When you ask for a callback we receive your name, mobile number, area or locality, the service you are interested in and your answer to one short question about it (for example, when you need care).",
          "With it we receive technical details about the request: the page you sent it from, the time it was sent and, if you arrived from an advertisement or a tracked link, the advertising click identifiers (gclid, gbraid, wbraid) and campaign tags (utm_source, utm_medium, utm_campaign, utm_term, utm_content) that came with the visit. These identifiers and tags are kept in your browser's local storage for up to 90 days so that a request sent from another page still carries them.",
          "The form does not ask for a diagnosis or medical reports. Please do not include them; our team will ask what is needed on the call.",
        ],
      },
      {
        heading: "How we use it",
        body: [
          "We use these details to call you back, to arrange the care you asked about and to understand which of our pages and advertisements bring requests.",
        ],
      },
      {
        heading: "Where it is stored and who sees it",
        body: [
          "Each request is saved to a Google Sheet that only our team can open, and a copy is emailed to our care team. Google provides these services to us.",
          "We do not sell your details.",
        ],
      },
      {
        heading: "Phone calls and WhatsApp",
        body: [
          "If you call us or message us on WhatsApp, we receive your number and what you tell us. WhatsApp messages are handled by WhatsApp under its own privacy policy.",
        ],
      },
      {
        heading: "Analytics and advertising tags",
        body: [
          "This website uses Google Tag Manager, which loads Google Analytics and Google Ads tags. They use cookies and similar technologies to measure visits and to record when a callback request or a WhatsApp tap happens. Your name and mobile number are never sent to these tags.",
        ],
      },
      {
        heading: "Your choices",
        body: [
          "You can ask us to see, correct or delete the details you sent through this website by writing to care@healthcross.org or calling 74390 36203.",
        ],
      },
    ],
  },
  terms: {
    path: "/terms",
    title: "Terms of Use",
    description:
      "The terms for using the Health Cross Organization website, its callback form and its contact links.",
    approved: false,
    lastUpdated: "",
    sections: [
      {
        heading: "About these terms",
        body: [
          "These terms cover your use of the Health Cross Organization website. Care services are arranged separately, by phone or WhatsApp, with our team.",
        ],
      },
      {
        heading: "Not for emergencies",
        body: [
          "This website and its callback form are not an emergency service. For chest pain, signs of a stroke, severe breathing trouble or unconsciousness, call 112 or go to the nearest hospital.",
        ],
      },
      {
        heading: "Information on this website",
        body: [
          "The articles and service descriptions on this website are general information. They are not medical advice for any individual and do not replace a consultation with a doctor.",
        ],
      },
      {
        heading: "Callback requests",
        body: [
          "Sending the callback form is a request for us to contact you. It is not a booking until our team confirms the details with you.",
          "Please give your own details, or those of a person who has agreed to you sharing them.",
        ],
      },
      {
        heading: "Prices",
        body: [
          "Any price shown on this website is a starting price. The final price is confirmed by our team before care begins.",
        ],
      },
      {
        heading: "Contact",
        body: ["Questions about these terms: care@healthcross.org or 74390 36203."],
      },
    ],
  },
};
