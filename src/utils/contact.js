import { useLocation } from "react-router-dom";
import { serviceCardsData, serviceGridData } from "../data/homeData";
import { blogs } from "../data/blogs";

// One place for the phone and WhatsApp details. 74390 36203 is the only
// number for calls; 97324 43744 is used for WhatsApp only.
export const CALL_DISPLAY = "74390 36203";
export const CALL_HREF = "tel:+917439036203";
export const WHATSAPP_NUMBER = "919732443744";
export const WHATSAPP_DISPLAY = "97324 43744";

// Every wa.me link carries a pre-filled message naming the service or page,
// so no chat ever opens blank.
export const whatsappLink = (topic) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello Health Cross, I would like to enquire about ${topic || "home health care"}.`
  )}`;

const serviceTitle = (slug) =>
  serviceCardsData.find((s) => s.slug === slug)?.title ||
  serviceGridData.find((s) => s.slug === slug)?.title;

const PAGE_TOPICS = {
  "/": "home health care in Kolkata",
  "/about": "Health Cross home health care",
  "/services": "your home care services",
  "/our-doctors": "a doctor from your clinical team",
  "/subscription": "your care subscription plans",
  "/contact": "home health care in Kolkata",
  "/blogs": "home health care in Kolkata",
};

// The topic a WhatsApp message names for a page: the service on a service
// page, the article on a blog post, otherwise the page itself.
export const topicForPath = (pathname = "/") => {
  const path = pathname.replace(/\/+$/, "") || "/";
  const service = path.match(/^\/services\/([^/]+)$/);
  if (service && serviceTitle(service[1])) return serviceTitle(service[1]);
  const post = path.match(/^\/blogs\/([^/]+)$/);
  if (post) {
    const found = blogs.find((b) => b.slug === post[1]);
    if (found) return `your article "${found.title}"`;
  }
  return PAGE_TOPICS[path] || "home health care in Kolkata";
};

// For site-wide buttons (navbar, footer, floating button): a WhatsApp link
// whose message names the page the visitor is on.
export const usePageWhatsappLink = () => whatsappLink(topicForPath(useLocation().pathname));
