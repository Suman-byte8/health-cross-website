import { serviceCardsData, serviceGridData } from "./homeData";
import { serviceDetails } from "./serviceDetails";

// Every service with its own page, merged from the "Care services" cards and
// the services grid (a service can appear in both, e.g. physiotherapy).
export const serviceSlugs = [
  ...new Set([...serviceCardsData, ...serviceGridData].map((s) => s.slug)),
];

export const getService = (slug) => {
  const card = serviceCardsData.find((s) => s.slug === slug);
  const item = serviceGridData.find((s) => s.slug === slug);
  if (!card && !item) return null;
  const details = serviceDetails[slug] ?? {};
  // Approved copy is published; drafts awaiting medical review are not.
  const copy = details.approved ? details.draft ?? {} : {};
  return {
    slug,
    title: item?.title ?? card.title,
    // Until the reviewed answer is approved, the existing description.
    answer: copy.answer || card?.description || item.desc,
    summary: card?.description ?? item.desc,
    icon: item?.icon ?? card.icon,
    h1: details.h1 || `${item?.title ?? card.title} in Kolkata`,
    question: details.question,
    clinicians: details.clinicians ?? [],
    related: (details.related ?? []).filter((s) => s !== slug && serviceSlugs.includes(s)),
    price: typeof details.price?.amount === "number" ? details.price : null,
    included: [...(card?.highlights ?? []), ...(item?.subServices ?? []), ...(copy.included ?? [])],
    suits: copy.suits ?? [],
    howItWorks: copy.howItWorks ?? [],
    faqs: copy.faqs ?? [],
    reviewedBy: details.approved ? details.reviewedBy : "",
    lastReviewed: details.approved ? details.lastReviewed : "",
  };
};
