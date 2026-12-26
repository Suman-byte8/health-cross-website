// Privacy Policy and Terms of Use.
//
// DRAFTS FOR THE CLIENT'S LEGAL REVIEW. They describe only what the website
// actually does today (the Contact page form that opens WhatsApp, WhatsApp
// and phone links, Google Tag Manager, Google Analytics and Google Ads
// tags). Update them if a form that stores details is added. They do not state a retention period, a grievance officer,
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
      "How Health Cross Organization uses the details you share with us through this website, by phone and on WhatsApp.",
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
        heading: "The callback form",
        body: [
          "The callback form on our Contact page does not store anything on this website. When you send it, it opens WhatsApp with your name, phone number and the service you chose written into a message, which you can read before you send it.",
        ],
      },
      {
        heading: "Phone calls and WhatsApp",
        body: [
          "If you call us or message us on WhatsApp, we receive your number and what you tell us. We use it to reply and to arrange the care you ask about. WhatsApp messages are handled by WhatsApp under its own privacy policy.",
          "We do not sell your details.",
        ],
      },
      {
        heading: "Analytics and advertising tags",
        body: [
          "This website uses Google Tag Manager, which loads Google Analytics and Google Ads tags. They use cookies and similar technologies to measure visits and to record when a WhatsApp tap happens. Your name and mobile number are never sent to these tags.",
        ],
      },
      {
        heading: "Your choices",
        body: [
          "You can ask us to see, correct or delete the details you have shared with us by writing to care@healthcross.org or calling 74390 36203.",
        ],
      },
    ],
  },
  terms: {
    path: "/terms",
    title: "Terms of Use",
    description:
      "The terms for using the Health Cross Organization website and its contact links.",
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
          "A callback request, by phone, WhatsApp or the Contact page form, is a request for us to contact you. It is not a booking until our team confirms the details with you.",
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
