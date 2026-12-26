// Per-service page content for /services/<slug>, in one place.
//
// Live now (layout and client-specified wording):
//   h1        the page's H1. Default: "<service title> in Kolkata".
//   question  the lead form's service-specific question: { label, options }.
//   clinicians  specialty ids (src/data/doctors.jsx) whose clinicians are
//             listed on the page. Only where the specialty clearly matches.
//   related   slugs of related services, linked at the foot of the page.
//   price     { amount: 999, unit: "per visit", note: "..." } once the client
//             confirms a starting price. amount is a number in rupees. Shown
//             on the page and published as an Offer. null = not shown.
//
// MEDICAL COPY AWAITING REVIEW: `draft` holds new page copy written for the
// client's medical reviewer. It is NOT shown on the site, and not put in the
// structured data, until the reviewer approves it: then set `approved: true`
// with `reviewedBy` (name, qualification) and `lastReviewed` (a date). The
// build refuses `approved: true` without both, and refuses two pages with
// the same FAQs or the same main text.
//   draft.answer      two-sentence direct answer, shown under the H1
//                     (until approved, the service's existing description).
//   draft.included    extra "What is included" points (the existing
//                     highlights / procedure lists are always shown).
//   draft.suits       "Who it suits" points.
//   draft.howItWorks  steps: [{ title, text }].
//   draft.faqs        4-6 questions: [{ q, a }]. FAQ JSON-LD uses exactly these.
//
// Never put placeholder text, guessed prices or unverified claims here; the
// build refuses "[placeholder]"-style text.

const startQuestion = {
  label: "When do you need care to start?",
  options: ["Today", "In the next few days", "Planning ahead"],
};
const testQuestion = {
  label: "When would you like the test?",
  options: ["Today", "Tomorrow", "Later this week"],
};

const service = (fields) => ({
  h1: "",
  question: startQuestion,
  clinicians: [],
  related: [],
  price: null,
  approved: false,
  reviewedBy: "",
  lastReviewed: "",
  ...fields,
});

export const serviceDetails = {
  "doctor-home-visit": service({
    h1: "Doctor home visit in Kolkata",
    question: { label: "When do you need the doctor?", options: ["Now", "Today", "Tomorrow or later"] },
    clinicians: ["general-medicine"],
    related: ["nursing-care", "home-blood-collection", "ecg-holter-at-home"],
    draft: {
      answer:
        "Health Cross sends a doctor to your home in Kolkata for a consultation when travelling to a clinic is hard for the patient. Call, WhatsApp or request a callback, and our team arranges a general physician or a specialist visit at a time that suits you.",
      included: [
        "Consultation and examination at home",
        "Review of current medicines and earlier prescriptions",
        "Advice on tests, nursing or other care the patient may need",
      ],
      suits: [
        "Elderly patients who find it hard to travel",
        "Patients recovering at home after a hospital stay",
        "Bedridden patients and people with limited mobility",
        "Families who want a doctor to check on a relative at home",
      ],
      howItWorks: [
        { title: "Tell us who the visit is for", text: "Share the patient's age, area and the main concern when you call or send the form." },
        { title: "We confirm the doctor and time", text: "Our team matches a general physician or specialist and confirms the visit time with you." },
        { title: "The doctor visits", text: "The doctor examines the patient at home and explains the next steps." },
        { title: "Follow-up care", text: "If tests, nursing or another visit are needed, we can arrange them for you." },
      ],
      faqs: [
        {
          q: "How much does a doctor home visit cost in Kolkata?",
          a: "The cost depends on whether you need a general physician or a specialist. Call 74390 36203 and our team will tell you the current charge before the visit is booked.",
        },
        {
          q: "Can I choose between a general physician and a specialist?",
          a: "Yes. Tell us the patient's main concern and we will suggest the right doctor, or arrange the specialist you ask for where one is available.",
        },
        {
          q: "Can the doctor visit today?",
          a: "Often, yes. Same-day visits depend on doctor availability in your area, so call us as early as you can and we will confirm a time.",
        },
        {
          q: "What should I keep ready for the visit?",
          a: "Keep the patient's current medicines, recent prescriptions and any test reports in one place so the doctor can see them.",
        },
        {
          q: "Is a home visit suitable in an emergency?",
          a: "No. For chest pain, signs of a stroke, severe breathing trouble or unconsciousness, call 112 or go to the nearest hospital straight away.",
        },
      ],
    },
  }),

  "medical-attendant": service({
    // Client input "use the word aya?" was not given, so the H1 says
    // "patient attendant" only.
    h1: "24x7 patient attendant service in Kolkata",
    question: { label: "Which shift?", options: ["12 hours day", "12 hours night", "24 hours"] },
    related: ["nursing-care", "elder-care-at-home", "hospital-bed-support"],
    draft: {
      answer:
        "A patient attendant from Health Cross stays with the patient at home to help with daily needs such as bathing, feeding, moving and toileting. You can book a 12-hour day shift, a 12-hour night shift or 24-hour care.",
      included: [
        "Help with bathing, dressing and personal hygiene",
        "Help with meals and feeding",
        "Help moving in bed, sitting up and walking",
        "Medicine reminders, as advised by the patient's doctor",
        "Company and supervision during the shift",
      ],
      suits: [
        "Elderly people who need help through the day or night",
        "Patients recovering at home after a hospital stay",
        "Bedridden patients who need regular turning and care",
        "Families who need someone with a relative while they work",
      ],
      howItWorks: [
        { title: "Tell us the patient's needs", text: "Share the patient's condition, mobility and the shift you need." },
        { title: "Choose a shift", text: "Pick a 12-hour day shift, a 12-hour night shift or 24-hour care." },
        { title: "Meet the attendant", text: "We confirm the attendant and the start date before the first shift." },
        { title: "Tell us if needs change", text: "If the patient needs nursing care as well, we can add a nurse." },
      ],
      faqs: [
        {
          q: "What does a 24-hour attendant cost?",
          a: "The charge depends on the shift and the patient's care needs. Call 74390 36203 and our team will give you the current rate before you book.",
        },
        {
          q: "Do I need an attendant or a nurse?",
          a: "An attendant helps with daily living: bathing, feeding, moving and company. A nurse does clinical work such as injections, IV drips, dressings and catheter care. If the patient needs both, tell us and we will plan it with you.",
        },
        {
          q: "Can an attendant give injections or medicines?",
          a: "An attendant can remind the patient to take medicines as the doctor advised, but does not give injections or IV drips. For those, book a nurse.",
        },
        {
          q: "Can I change from a 12-hour to a 24-hour shift later?",
          a: "Yes. Tell our team and we will arrange the change.",
        },
      ],
    },
  }),

  "nursing-care": service({
    h1: "Home nursing in Kolkata, for one visit or round the clock",
    question: {
      label: "What do you need?",
      options: ["Injection or IV", "Dressing", "Catheter or tube care", "Nursing shift"],
    },
    related: ["drug-administration", "medical-procedures", "medical-attendant"],
    draft: {
      answer:
        "A Health Cross nurse can come for a single visit, such as an injection or a dressing, or stay for a full nursing shift at home. Treatment such as injections and IV drips is given only on a doctor's prescription.",
      included: [
        "Single nursing visits for injections, IV drips and dressings",
        "Catheter, feeding tube and stoma care",
        "Nursing shifts for patients who need care through the day or night",
        "Checking and recording vital signs",
        "Care after surgery or a hospital stay",
      ],
      suits: [
        "Patients who need injections or IV treatment at home",
        "Patients with wounds, catheters or feeding tubes",
        "Patients recovering at home after surgery",
        "Bedridden and elderly patients who need regular nursing",
      ],
      howItWorks: [
        { title: "Tell us what is needed", text: "Say whether you need a single visit or a nursing shift." },
        { title: "Keep the prescription ready", text: "For injections, IV drips and other treatment, the nurse needs the doctor's prescription." },
        { title: "The nurse visits", text: "We confirm the nurse and time, and the nurse gives the care at home." },
        { title: "Ongoing care", text: "For longer care we can arrange regular visits or shifts." },
      ],
      faqs: [
        {
          q: "Can a nurse give an injection or IV drip at home?",
          a: "Yes, a nurse can give injections and IV drips at home, but only on a doctor's prescription. Keep the prescription and the medicines ready for the visit.",
        },
        {
          q: "Can I book a nurse for one visit only?",
          a: "Yes. You can book a single visit, for example for an injection or a dressing, or a nursing shift for longer care.",
        },
        {
          q: "Do you provide nurses for night shifts?",
          a: "Yes. Tell us the hours you need and we will confirm a nurse for the shift.",
        },
        {
          q: "What is the difference between a nurse and a patient attendant?",
          a: "A nurse does clinical care such as injections, drips, dressings and catheter care. An attendant helps with daily living such as bathing, feeding and moving.",
        },
      ],
    },
  }),

  "critical-care-setup": service({
    h1: "ICU setup at home in Kolkata, planned with your doctor",
    question: { label: "Where is the patient now?", options: ["In hospital", "At home"] },
    clinicians: ["general-medicine"],
    related: ["critical-care-technologist", "cpap-bipap-ventilation", "hospital-bed-support"],
    draft: {
      answer:
        "Health Cross can set up ICU-style care at home, with monitoring equipment and trained staff, for some patients whose condition is stable. It is arranged only with the agreement of the patient's treating doctor, who decides whether home care is safe.",
      included: [
        "Planning the setup with the patient's treating doctor",
        "Equipment such as a hospital bed, monitor and oxygen or breathing support, as the doctor advises",
        "Trained nursing and critical care staff at home",
      ],
      suits: [
        "Stable patients whose treating doctor agrees they can be cared for at home",
        "Patients moving home from a hospital ICU on the doctor's advice",
        "Patients who need long-term monitoring or breathing support",
      ],
      howItWorks: [
        { title: "Talk to the treating doctor", text: "The patient's doctor decides whether care at home is suitable." },
        { title: "Plan the setup", text: "We go through the doctor's advice and the equipment and staff it needs." },
        { title: "Set up at home", text: "We install the equipment and arrange the staff before the patient comes home." },
        { title: "Care continues", text: "The team follows the treating doctor's plan and keeps them informed." },
      ],
      faqs: [
        {
          q: "Can a patient get ICU care at home?",
          a: "Only some patients. ICU-style care at home suits patients whose condition is stable, and only with the treating doctor's agreement. Patients who are unstable need to stay in hospital.",
        },
        {
          q: "Can you arrange the move from hospital to home?",
          a: "Yes. Tell us when the treating doctor plans the discharge and we will plan the setup and transport with you.",
        },
        {
          q: "Who decides what equipment is needed?",
          a: "The treating doctor. We arrange the equipment and staff that the doctor's plan calls for.",
        },
        {
          q: "What happens if the patient's condition gets worse at home?",
          a: "The care team follows the treating doctor's instructions and contacts the doctor. If it is an emergency, they call 112 or move the patient to hospital.",
        },
      ],
    },
  }),

  "elder-care-at-home": service({
    related: ["medical-attendant", "doctor-home-visit", "physiotherapy"],
    draft: {
      answer:
        "Health Cross helps elderly people live safely at home with day-to-day assistance, medicine support and company. Care can be planned for a few hours, a day or night shift, or round the clock.",
      included: ["Help with getting around the home safely", "Coordination of doctor visits and tests when needed"],
      suits: [
        "Seniors who live alone or are alone during the day",
        "Elderly people who need help with daily routines",
        "Families who want someone to look in on a parent",
      ],
      howItWorks: [
        { title: "Tell us about your parent or relative", text: "Share their routine, health needs and what help they want." },
        { title: "Agree a care plan", text: "We suggest the hours and the kind of carer that fit." },
        { title: "Care begins", text: "We confirm the carer and the start date with you." },
      ],
      faqs: [
        {
          q: "What kind of help does elder care at home include?",
          a: "Day-to-day help such as bathing, meals, moving around safely, medicine reminders and company. We can also arrange doctor visits and tests.",
        },
        {
          q: "Can elder care be for a few hours a day only?",
          a: "Tell us the hours you need and our team will tell you what can be arranged.",
        },
        {
          q: "Can you arrange a doctor to check on my parent at home?",
          a: "Yes. We can arrange a doctor home visit alongside the daily care.",
        },
        {
          q: "I live in another city. Can I arrange care for my parent in Kolkata?",
          a: "Yes. You can arrange care by phone or WhatsApp, and our team keeps you updated.",
        },
      ],
    },
  }),

  physiotherapy: service({
    h1: "Physiotherapy at home in Kolkata",
    clinicians: ["physiotherapy"],
    related: ["elder-care-at-home", "doctor-home-visit", "hospital-bed-support"],
    draft: {
      answer:
        "A Health Cross physiotherapist visits your home to help with recovery, movement and strength after an illness, injury or surgery. Sessions follow a plan built around the patient's own recovery goals.",
      included: ["An assessment at the first visit", "Exercises the patient can continue between sessions"],
      suits: [
        "Patients recovering after surgery or a fracture",
        "Elderly people with stiffness or weakness",
        "Patients recovering after a stroke, on their doctor's advice",
        "People with back, neck or joint pain",
      ],
      howItWorks: [
        { title: "Book the first session", text: "Tell us the patient's condition and share any doctor's advice." },
        { title: "Assessment", text: "The physiotherapist assesses movement and agrees goals with the patient." },
        { title: "Regular sessions", text: "Sessions continue at home on the schedule you agree." },
      ],
      faqs: [
        {
          q: "Do I need a doctor's referral for physiotherapy at home?",
          a: "If the patient is under a doctor's care, for example after surgery or a stroke, share the doctor's advice with the physiotherapist so the sessions follow it.",
        },
        {
          q: "How many physiotherapy sessions will be needed?",
          a: "It depends on the condition and the patient's progress. The physiotherapist will suggest a schedule after the first assessment.",
        },
        {
          q: "What should the patient wear for a session?",
          a: "Loose, comfortable clothes that make movement easy.",
        },
        {
          q: "Can physiotherapy help after a fall?",
          a: "Physiotherapy can help with strength and balance after a fall once a doctor has checked the patient for injuries.",
        },
      ],
    },
  }),

  "emergency-home-care": service({
    question: { label: "When do you need care?", options: ["Now", "Today", "Planning ahead"] },
    related: ["ambulance-service", "doctor-home-visit", "nursing-care"],
    draft: {
      answer:
        "Health Cross coordinates urgent home care at any hour, such as a doctor visit, a nurse or an ambulance. For a medical emergency such as chest pain, a stroke, severe breathing trouble or unconsciousness, call 112 or go to the nearest hospital first.",
      included: ["24×7 phone line to our care team", "Urgent doctor or nurse visits, where available", "Ambulance arrangement when the patient needs hospital care"],
      suits: [
        "A sudden change in a patient already cared for at home",
        "Urgent needs that are not a life-threatening emergency",
        "Families who need help arranging hospital transport",
      ],
      howItWorks: [
        { title: "Call us", text: "Call 74390 36203 any time and describe what is happening." },
        { title: "We arrange help", text: "Our team arranges a doctor, nurse or ambulance, depending on the need." },
      ],
      faqs: [
        {
          q: "Should I call Health Cross or 112 in an emergency?",
          a: "For chest pain, signs of a stroke, severe breathing trouble or unconsciousness, call 112 or go to the nearest hospital first. Call us for urgent home care that is not life-threatening.",
        },
        {
          q: "Is your phone line open at night?",
          a: "Yes. You can call 74390 36203 at any hour.",
        },
        {
          q: "Can you arrange an ambulance?",
          a: "Yes. Tell us the pickup address and the hospital, and we will arrange transport.",
        },
        {
          q: "What should I tell you when I call?",
          a: "The patient's age, what is happening, the address and any medicines the patient takes.",
        },
      ],
    },
  }),

  "portable-oxygen-support": service({
    clinicians: ["pulmonology"],
    related: ["cpap-bipap-ventilation", "critical-care-setup", "nursing-care"],
    draft: {
      answer:
        "Health Cross arranges oxygen support at home, using the equipment and flow the patient's doctor prescribes. Oxygen should be used only on a doctor's advice.",
      included: ["Delivery and setup of oxygen equipment", "A demonstration of how to use it", "Help arranging refills or replacement"],
      suits: [
        "Patients whose doctor has prescribed oxygen at home",
        "Patients coming home from hospital on oxygen",
      ],
      howItWorks: [
        { title: "Share the prescription", text: "Send us the doctor's oxygen prescription." },
        { title: "Delivery and setup", text: "We deliver the equipment and show the family how to use it." },
      ],
      faqs: [
        {
          q: "Do I need a prescription for oxygen at home?",
          a: "Yes. Oxygen is a medicine, and the doctor decides whether it is needed and how much.",
        },
        {
          q: "Will you show us how to use the equipment?",
          a: "Yes. We show the family how to use it when we set it up.",
        },
        {
          q: "Who do we call if the equipment stops working?",
          a: "Call us on 74390 36203. If the patient is struggling to breathe, call 112.",
        },
        {
          q: "Can oxygen be kept near a gas stove?",
          a: "No. Keep oxygen away from flames, cooking gas and smoking.",
        },
      ],
    },
  }),

  "cpap-bipap-ventilation": service({
    clinicians: ["pulmonology"],
    related: ["portable-oxygen-support", "critical-care-setup", "critical-care-technologist"],
    draft: {
      answer:
        "Health Cross arranges CPAP, BiPAP and ventilator support at home for patients whose doctor has prescribed it. Settings are always those set by the treating doctor.",
      included: ["Equipment delivery and setup", "Help with masks and fitting", "Trained staff for patients on ventilator support"],
      suits: [
        "Patients with sleep apnoea on prescribed CPAP",
        "Patients prescribed BiPAP for breathing support",
        "Stable patients on long-term ventilation, with the treating doctor's agreement",
      ],
      howItWorks: [
        { title: "Share the prescription", text: "Send us the doctor's prescription with the settings." },
        { title: "Setup at home", text: "We set up the machine to the doctor's settings and show you how to use it." },
      ],
      faqs: [
        {
          q: "What is the difference between CPAP and BiPAP?",
          a: "CPAP gives one steady air pressure. BiPAP gives a higher pressure when breathing in and a lower one when breathing out. The doctor decides which one a patient needs.",
        },
        {
          q: "Can you set up a ventilator at home?",
          a: "For stable patients, with the treating doctor's agreement and plan. See our ICU setup at home page.",
        },
        {
          q: "Who sets the machine's pressure?",
          a: "The treating doctor. We set the machine to the doctor's prescribed settings.",
        },
        {
          q: "What if the mask is uncomfortable?",
          a: "Tell us. A different size or type of mask can often help.",
        },
      ],
    },
  }),

  "critical-care-technologist": service({
    related: ["critical-care-setup", "cpap-bipap-ventilation", "nursing-care"],
    draft: {
      answer:
        "A critical care technologist looks after the monitors, ventilators and other equipment used for critically ill patients at home. They work alongside the nursing team and follow the treating doctor's plan.",
      included: ["Running and checking monitors and breathing equipment", "Day and night shifts"],
      suits: ["Patients with an ICU setup at home", "Patients on ventilator or BiPAP support at home"],
      howItWorks: [
        { title: "Tell us about the setup", text: "Share the equipment in use and the doctor's plan." },
        { title: "Shifts are arranged", text: "We arrange technologists for the hours needed." },
      ],
      faqs: [
        {
          q: "What does a critical care technologist do?",
          a: "They operate and check the equipment used in critical care, such as monitors and ventilators, and alert the team if something changes.",
        },
        {
          q: "Is a technologist the same as a nurse?",
          a: "No. The technologist handles the equipment; nurses give the clinical care. Many home ICU setups need both.",
        },
        {
          q: "Can a technologist stay through the night?",
          a: "Yes. Shifts can cover the day, the night or both.",
        },
        {
          q: "Do I need a technologist for oxygen alone?",
          a: "Usually not. Ask the treating doctor what the patient's care needs.",
        },
      ],
    },
  }),

  "ecg-holter-at-home": service({
    question: testQuestion,
    clinicians: ["cardiology"],
    related: ["doctor-home-visit", "home-blood-collection", "portable-x-ray"],
    draft: {
      answer:
        "Health Cross can record an ECG or fit a Holter monitor at home, so the patient does not need to travel for the test. The report goes to your doctor, who explains the result.",
      included: ["ECG recording at home", "Holter monitor fitting and collection"],
      suits: ["Patients whose doctor has asked for an ECG or Holter test", "Patients who find it hard to travel to a test centre"],
      howItWorks: [
        { title: "Share the doctor's request", text: "Send us the prescription for the test." },
        { title: "Test at home", text: "A technician records the ECG, or fits the Holter and collects it later." },
        { title: "Report", text: "The report is shared with you for your doctor." },
      ],
      faqs: [
        {
          q: "What is the difference between an ECG and a Holter test?",
          a: "An ECG records the heart's rhythm for a few minutes. A Holter monitor records it continuously, usually for a day or more, while the patient goes about normal life.",
        },
        {
          q: "Do I need a prescription for an ECG at home?",
          a: "Please share your doctor's request if you have one, so the right test is done and the report goes to them.",
        },
        {
          q: "Can I bathe while wearing a Holter monitor?",
          a: "Usually not, as the device must stay dry. The technician will explain what to avoid.",
        },
        {
          q: "Who explains the ECG result?",
          a: "Your doctor. We can also arrange a doctor home visit if you need one.",
        },
      ],
    },
  }),

  "ncv-emg": service({
    question: testQuestion,
    clinicians: ["neurology"],
    related: ["eeg", "doctor-home-visit", "physiotherapy"],
    draft: {
      answer:
        "Health Cross can carry out NCV and EMG tests at home, which check how well nerves and muscles are working. The test is done on a doctor's request, and the report goes to that doctor.",
      included: ["Nerve conduction study (NCV)", "Electromyography (EMG)"],
      suits: ["Patients whose doctor has asked for an NCV or EMG test", "Patients who find it hard to travel to a test centre"],
      howItWorks: [
        { title: "Share the doctor's request", text: "Send us the prescription that names the test." },
        { title: "Test at home", text: "We confirm a time and do the test at home." },
        { title: "Report", text: "The report is shared for your doctor to review." },
      ],
      faqs: [
        {
          q: "What does an NCV test check?",
          a: "It measures how fast signals travel along the nerves.",
        },
        {
          q: "What does an EMG test check?",
          a: "It records the electrical activity of muscles.",
        },
        {
          q: "How should the patient prepare?",
          a: "Keep the skin clean and avoid lotions or oils on the day. Ask your doctor whether any medicines should be paused.",
        },
        {
          q: "Who reads the NCV or EMG report?",
          a: "The doctor who asked for the test explains the result to you.",
        },
      ],
    },
  }),

  eeg: service({
    question: testQuestion,
    clinicians: ["neurology"],
    related: ["ncv-emg", "doctor-home-visit", "ecg-holter-at-home"],
    draft: {
      answer:
        "Health Cross can record an EEG at home, a test that records the brain's electrical activity. It is done on a doctor's request, and the report goes to that doctor.",
      included: ["EEG recording at home"],
      suits: ["Patients whose doctor has asked for an EEG", "Patients who find it hard to travel to a test centre"],
      howItWorks: [
        { title: "Share the doctor's request", text: "Send us the prescription for the EEG." },
        { title: "Recording at home", text: "A technician places small sensors on the scalp and records the EEG." },
        { title: "Report", text: "The recording is reported for your doctor." },
      ],
      faqs: [
        {
          q: "What is an EEG?",
          a: "A test that records the brain's electrical activity through small sensors placed on the scalp.",
        },
        {
          q: "How should the patient prepare for an EEG?",
          a: "Wash the hair the day before and do not use oil or gel. Ask your doctor about medicines and sleep before the test.",
        },
        {
          q: "Does an EEG hurt?",
          a: "No. The sensors only record activity; they do not send anything into the body.",
        },
        {
          q: "Who explains the EEG result?",
          a: "The doctor who asked for the test.",
        },
      ],
    },
  }),

  uroflowmetry: service({
    question: testQuestion,
    related: ["home-blood-collection", "doctor-home-visit", "nursing-care"],
    draft: {
      answer:
        "Health Cross can carry out uroflowmetry at home, a test that measures the flow of urine. It is done on a doctor's request, and the result goes to that doctor.",
      included: ["Uroflowmetry test at home"],
      suits: ["Patients whose doctor has asked for a urine flow test"],
      howItWorks: [
        { title: "Share the doctor's request", text: "Send us the prescription for the test." },
        { title: "Test at home", text: "The patient passes urine into a measuring device, in private." },
        { title: "Report", text: "The result is shared for your doctor." },
      ],
      faqs: [
        {
          q: "What does uroflowmetry measure?",
          a: "How fast and how much urine is passed.",
        },
        {
          q: "How should the patient prepare?",
          a: "Arrive at the test with a comfortably full bladder. The technician will tell you when to start drinking water.",
        },
        {
          q: "Is the test private?",
          a: "Yes. The patient uses the device alone.",
        },
        {
          q: "Who explains the result?",
          a: "The doctor who asked for the test.",
        },
      ],
    },
  }),

  "home-blood-collection": service({
    question: testQuestion,
    related: ["doctor-home-visit", "ecg-holter-at-home", "uroflowmetry"],
    draft: {
      answer:
        "Health Cross collects blood samples at home for the tests your doctor has asked for. The sample goes to the laboratory and the report is shared with you.",
      included: ["Sample collection at home", "Delivery of the sample to the laboratory"],
      suits: ["Patients who find it hard to travel to a laboratory", "Patients who need regular blood tests"],
      howItWorks: [
        { title: "Share the test list", text: "Send us the doctor's prescription with the tests." },
        { title: "Collection at home", text: "We confirm a time and collect the sample." },
        { title: "Report", text: "The laboratory report is shared with you." },
      ],
      faqs: [
        {
          q: "Do I need to fast before a blood test?",
          a: "Some tests need fasting and others do not. Ask your doctor, and tell us the tests when you book so we can remind you.",
        },
        {
          q: "Can you collect blood early in the morning?",
          a: "Tell us the time you need, and our team will confirm what is available.",
        },
        {
          q: "Which tests can be collected at home?",
          a: "Most routine blood tests. Share the prescription and we will confirm.",
        },
        {
          q: "How will I get the report?",
          a: "We share the laboratory report with you once it is ready.",
        },
      ],
    },
  }),

  "hospital-bed-support": service({
    related: ["medical-attendant", "elder-care-at-home", "critical-care-setup"],
    draft: {
      answer:
        "Health Cross arranges a hospital bed at home for patients who spend long hours in bed. We deliver and set up the bed and show the family how to use it.",
      included: ["Delivery and setup at home", "A demonstration of the bed's controls"],
      suits: ["Bedridden patients", "Patients recovering at home after surgery", "Patients being cared for with an ICU setup at home"],
      howItWorks: [
        { title: "Tell us the patient's needs", text: "Share the patient's condition and the space available." },
        { title: "Delivery and setup", text: "We deliver the bed and set it up." },
      ],
      faqs: [
        {
          q: "Who needs a hospital bed at home?",
          a: "Patients who spend most of the day in bed, or who need to sit up or change position easily.",
        },
        {
          q: "How much space does a hospital bed need?",
          a: "Tell us the room size and we will advise. Leave space on both sides for carers.",
        },
        {
          q: "Will you show us how to use the bed?",
          a: "Yes, when we set it up.",
        },
        {
          q: "Can you also arrange an attendant?",
          a: "Yes. See our patient attendant service.",
        },
      ],
    },
  }),

  "ambulance-service": service({
    question: { label: "When is the ambulance needed?", options: ["Now", "Later today", "Another day"] },
    related: ["emergency-home-care", "critical-care-setup", "doctor-home-visit"],
    draft: {
      answer:
        "Health Cross arranges ambulances to take patients between home and hospital. For a life-threatening emergency, call 112 straight away.",
      included: ["Home to hospital and hospital to home transfers", "Planned transfers for appointments and discharge"],
      suits: ["Patients going to hospital who cannot travel by car", "Patients coming home after discharge"],
      howItWorks: [
        { title: "Call us", text: "Call 74390 36203 with the pickup address and destination." },
        { title: "Ambulance arranged", text: "We arrange the ambulance and confirm the timing." },
      ],
      faqs: [
        {
          q: "Should I call 112 or Health Cross for an ambulance?",
          a: "For a life-threatening emergency, call 112. Call us to arrange planned or non-emergency transfers.",
        },
        {
          q: "Can you arrange transport home after hospital discharge?",
          a: "Yes. Tell us the hospital and discharge time.",
        },
        {
          q: "What information do you need?",
          a: "The patient's condition, the pickup address, the destination and the time.",
        },
        {
          q: "Can a family member travel with the patient?",
          a: "Usually one person can. Ask when you book.",
        },
      ],
    },
  }),

  "portable-x-ray": service({
    question: testQuestion,
    related: ["doctor-home-visit", "ecg-holter-at-home", "home-blood-collection"],
    draft: {
      answer:
        "Health Cross can take an X-ray at home with a portable machine, for patients who cannot easily travel. It is done on a doctor's request, and the report goes to that doctor.",
      included: ["Portable X-ray at home", "Report for your doctor"],
      suits: ["Bedridden and elderly patients", "Patients whose doctor has asked for an X-ray"],
      howItWorks: [
        { title: "Share the doctor's request", text: "Send us the prescription that names the X-ray." },
        { title: "X-ray at home", text: "We bring the portable machine and take the X-ray." },
        { title: "Report", text: "The report is shared for your doctor." },
      ],
      faqs: [
        {
          q: "Do I need a prescription for an X-ray at home?",
          a: "Yes. An X-ray is taken on a doctor's request.",
        },
        {
          q: "Is a home X-ray safe for the family?",
          a: "The technician will ask others to stand away during the X-ray, as in any X-ray room.",
        },
        {
          q: "Should a pregnant woman be in the room?",
          a: "No. Tell the technician if anyone at home is pregnant.",
        },
        {
          q: "Who explains the X-ray report?",
          a: "The doctor who asked for it.",
        },
      ],
    },
  }),

  "medical-procedures": service({
    related: ["nursing-care", "drug-administration", "doctor-home-visit"],
    draft: {
      answer:
        "Health Cross carries out clinical procedures at home, such as catheter insertion, feeding tube insertion, dressings and stoma care. Each procedure is done on the treating doctor's advice by trained staff.",
      included: [],
      suits: ["Patients with catheters, tubes, stomas or wounds", "Patients the doctor has advised to have a procedure at home"],
      howItWorks: [
        { title: "Share the doctor's advice", text: "Tell us which procedure the doctor has advised." },
        { title: "We confirm the visit", text: "We arrange the right professional and a time." },
        { title: "Procedure at home", text: "The procedure is done at home, and we tell you about follow-up care." },
      ],
      faqs: [
        {
          q: "Which procedures can be done at home?",
          a: "The procedures listed on this page. Tell us what the doctor has advised and we will confirm.",
        },
        {
          q: "Do I need a doctor's advice for a procedure at home?",
          a: "Yes. Procedures are done on the treating doctor's advice.",
        },
        {
          q: "How often does a urinary catheter need changing?",
          a: "It depends on the catheter type and the doctor's advice. We can arrange regular changes.",
        },
        {
          q: "Who should I call if a tube or catheter comes out?",
          a: "Call us on 74390 36203. If the patient is unwell, call 112.",
        },
      ],
    },
  }),

  "drug-administration": service({
    question: {
      label: "What do you need?",
      options: ["Injection", "IV drip or infusion", "Blood transfusion"],
    },
    related: ["nursing-care", "medical-procedures", "home-blood-collection"],
    draft: {
      answer:
        "A Health Cross nurse gives injections, IV drips and infusions at home, so the patient does not need to travel for each dose. Every treatment is given only on a doctor's prescription.",
      included: [],
      suits: ["Patients on a course of injections or IV antibiotics", "Patients the doctor has prescribed an infusion for"],
      howItWorks: [
        { title: "Share the prescription", text: "Send us the doctor's prescription with the medicine and dose." },
        { title: "Keep the medicine ready", text: "Keep the prescribed medicine ready for the visit." },
        { title: "Treatment at home", text: "The nurse gives the treatment as prescribed." },
      ],
      faqs: [
        {
          q: "Do I need a prescription for an injection at home?",
          a: "Yes. The nurse gives injections and drips only on a doctor's prescription.",
        },
        {
          q: "Who buys the medicine?",
          a: "Keep the prescribed medicine ready for the visit. Ask us if you need help.",
        },
        {
          q: "Can a full course of IV antibiotics be given at home?",
          a: "Often, yes, if the doctor agrees. We arrange a visit for each dose.",
        },
        {
          q: "Can a blood transfusion be done at home?",
          a: "Only where the treating doctor advises it and arranges the blood.",
        },
      ],
    },
  }),
};
