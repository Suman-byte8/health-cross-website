import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import Seo from "../components/common/Seo";
import PageHeader from "../components/common/PageHeader";
import { CALL_DISPLAY, CALL_HREF, WHATSAPP_DISPLAY, whatsappLink } from "../utils/contact";

const links = [
  { label: "Home", to: "/" },
  { label: "Our Services", to: "/services" },
  { label: "Health Insights", to: "/blogs" },
  { label: "Contact Us", to: "/contact" },
];

// Shown for any URL that isn't a page, including unknown /services/... and
// /blogs/... addresses. The build writes it to 404.html, which the server
// returns with a real 404 status. No canonical URL, and kept out of search
// results (noindex).
export default function NotFound() {
  return (
    <div className="bg-[#fafbf9] text-[#1a1a1a]">
      <Seo
        title="Page Not Found"
        description="The page you were looking for isn't here. It may have moved, or the link may be incorrect."
        noindex
      />
      <PageHeader
        title="Page not found"
        description="The page you were looking for isn't here. It may have moved, or the link may be incorrect."
      />
      <section className="py-10 lg:py-14">
        <div className="mx-auto max-w-[760px] px-4 sm:px-6">
          <h2 className="text-[20px] font-bold leading-snug">Try one of these pages</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {links.map(({ label, to }) => (
              <li key={to}>
                <Link
                  to={to}
                  className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-5 py-4 text-sm font-semibold shadow-sm transition hover:border-[#0d7055]/40 hover:text-[#0d7055]"
                >
                  {label} <ArrowRight className="h-4 w-4 text-[#0d7055]" />
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-8 text-sm leading-6 text-[#1a1a1a]/70">
            Need care at home now? Our helpline works 24/7.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={CALL_HREF}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0d7055] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0a5243]"
            >
              <Phone className="h-4 w-4" /> Call {CALL_DISPLAY}
            </a>
            <a
              href={whatsappLink("help finding a page on your website")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1eb855]"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp {WHATSAPP_DISPLAY}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
