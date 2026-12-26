import { WHATSAPP_NUMBER, topicForPath } from "./contact";

// Events for Google Tag Manager (GTM-56DCDWF2), pushed to the dataLayer.
// Never put a name or phone number in an event. Phone taps are not pushed
// here: Tag Manager already tracks them itself as "Website_phone_click".

export const pushEvent = (event, params) => {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
};

// Pushed once, only after the lead endpoint has confirmed the save.
export const trackLead = ({ service, area, page_path }) =>
  pushEvent("generate_lead", { service, area, page_path });

const serviceForLink = (link) => {
  if (link.dataset.service) return link.dataset.service;
  const match = window.location.pathname.match(/^\/services\/([^/]+)/);
  return match ? topicForPath(window.location.pathname) : "general";
};

// One listener for every WhatsApp link to our number on the site (share
// links to other chats are not counted). A link can name its service with
// data-service; otherwise a service page's own service is used.
export const installWhatsappTracking = () => {
  const onClick = (event) => {
    const link = event.target.closest?.(`a[href*="wa.me/${WHATSAPP_NUMBER}"]`);
    if (!link) return;
    pushEvent("whatsapp_click", {
      service: serviceForLink(link),
      page_path: window.location.pathname,
    });
  };
  document.addEventListener("click", onClick, true);
  return () => document.removeEventListener("click", onClick, true);
};
