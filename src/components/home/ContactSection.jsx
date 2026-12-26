import { Clock3, Heart, MapPin, MessageCircle, Phone } from "lucide-react";
import LeadForm from "../common/LeadForm";
import { CALL_DISPLAY, CALL_HREF, whatsappLink } from "../../utils/contact";

const SERVICES = [
  "Elder Care",
  "Critical Care",
  "Physiotherapy",
  "Nursing",
  "Doctor Visit",
  "Diagnostics",
  "Something else",
];

const ContactSection = () => {
  const heroWhatsApp = whatsappLink("home health care in Kolkata");

  return (
    <section id="contact" className="bg-[#f4f8f6] py-10 lg:py-14">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#e5f3ef] via-white to-[#fff8e1] border border-gray-200 p-5 sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white border border-gray-200 px-3 py-1 text-xs font-bold text-[#0d7055]">
                <Heart className="h-3.5 w-3.5" /> Elderly Care Focus
              </div>

              <h2 className="mt-4 text-[28px] font-bold lg:text-[36px] leading-tight tracking-tight">
                Care Should Feel{" "}
                <span className="font-serif italic font-normal text-[#0d7055]">
                  Close to Home.
                </span>
              </h2>

              <p className="mt-3 max-w-[520px] text-sm leading-6 text-[#1a1a1a]/65">
                Whether it is a doctor visit, nursing support or a full ICU
                setup, we bring hospital-quality care with the warmth of home.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a href={CALL_HREF} className="inline-flex items-center gap-2 rounded-lg bg-[#0d7055] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#0a5243] transition">
                  <Phone className="h-4 w-4" /> Call Now {CALL_DISPLAY}
                </a>

                <a href={heroWhatsApp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#1eb855] transition">
                  <MessageCircle className="h-4 w-4" /> WhatsApp Us
                </a>
              </div>

              <div className="mt-5 flex flex-wrap gap-4 text-xs text-[#1a1a1a]/60">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" /> 68/44 Jessore Rd, Kolkata
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock3 className="h-3.5 w-3.5" /> 24/7 Coordination
                </span>
              </div>
            </div>

            <LeadForm serviceOptions={SERVICES} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;