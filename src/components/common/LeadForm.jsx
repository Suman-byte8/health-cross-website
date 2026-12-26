import { useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Loader2, MessageCircle, Phone } from "lucide-react";
import { CALL_DISPLAY, CALL_HREF, whatsappLink } from "../../utils/contact";
import { getAttribution } from "../../utils/attribution";
import { trackLead } from "../../utils/tracking";
import { LEAD_ENDPOINT, normalizeMobile, submitLead, validateLead } from "../../utils/leads";

const inputClass =
  "w-full rounded-xl border bg-[#fafbf9] px-4 py-3 text-base outline-none transition focus:border-[#0d7055] focus:ring-2 focus:ring-[#e5f3ef] sm:text-sm";
const borderClass = (hasError) => (hasError ? "border-red-500" : "border-gray-200");
const labelClass = "mb-1 block text-xs font-semibold text-[#1a1a1a]/75";
const errorClass = "mt-1 text-xs font-medium text-red-600";

const ContactButtons = ({ topic, className = "" }) => (
  <div className={`grid gap-2 sm:grid-cols-2 ${className}`}>
    <a
      href={CALL_HREF}
      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#0d7055] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0a5243]"
    >
      <Phone className="h-4 w-4" /> Call {CALL_DISPLAY}
    </a>
    <a
      href={whatsappLink(topic)}
      data-service={topic}
      target="_blank"
      rel="noreferrer"
      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1eb855]"
    >
      <MessageCircle className="h-4 w-4" /> WhatsApp us
    </a>
  </div>
);

/**
 * The one lead form, used on the Contact page and every service page.
 *
 * - `service`  the service this page is about. Leave it out on the Contact
 *              page and pass `serviceOptions` instead: the visitor picks one.
 * - `question` the service-specific question: { label, options: [...] }.
 *
 * The lead is saved to the endpoint first. Success (thank-you, call and a
 * pre-filled WhatsApp button) shows only once the endpoint confirms the
 * save; on failure the details stay in the form with call and WhatsApp
 * buttons. Each confirmed save pushes one "generate_lead" event to the
 * dataLayer (service, area, page_path) and calls `onSaved`.
 */
export default function LeadForm({
  service,
  serviceOptions = [],
  question,
  title = "Request a callback",
  onSaved,
  className = "",
}) {
  const uid = useId();
  const [values, setValues] = useState({ name: "", phone: "", area: "", answer: "", website: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | saved | failed
  const sending = useRef(false);

  const chosenService = service || values.answer;
  const activeQuestion = service
    ? question
    : serviceOptions.length > 0 && { label: "Which service do you need?", options: serviceOptions };
  const topic = chosenService || "home health care in Kolkata";

  if (!LEAD_ENDPOINT) {
    // No endpoint configured yet: never show a form that cannot save.
    return (
      <div className={`rounded-xl border border-gray-200 bg-white p-5 shadow-lg ${className}`}>
        <h2 className="text-[15px] font-bold text-[#1a1a1a]">Talk to our care team</h2>
        <p className="mt-1 text-sm text-[#1a1a1a]/65">Call or WhatsApp us, 24×7.</p>
        <ContactButtons topic={topic} className="mt-4" />
      </div>
    );
  }

  const update = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (sending.current || status === "saved") return;

    const found = validateLead(values, Boolean(activeQuestion));
    if (Object.keys(found).length > 0) {
      setErrors(found);
      const first = ["name", "phone", "area", "answer"].find((key) => found[key]);
      event.currentTarget.querySelector(`[name="${first}"]`)?.focus();
      return;
    }

    // Honeypot: real visitors never see or fill this field.
    if (values.website) {
      setStatus("saved");
      return;
    }

    sending.current = true;
    setStatus("sending");
    const payload = {
      name: values.name.trim(),
      phone: normalizeMobile(values.phone),
      area: values.area.trim(),
      service: chosenService || "General enquiry",
      question: activeQuestion?.label || "",
      answer: service ? values.answer : "",
      page_url: window.location.href,
      page_path: window.location.pathname,
      ...getAttribution(),
      submitted_at: new Date().toISOString(),
      website: values.website,
    };

    try {
      await submitLead(payload);
      setStatus("saved");
      // Once per confirmed save; no name or phone number in the event.
      const event = { service: payload.service, area: payload.area, page_path: payload.page_path };
      trackLead(event);
      onSaved?.(event);
    } catch {
      setStatus("failed");
    } finally {
      sending.current = false;
    }
  };

  if (status === "saved") {
    return (
      <div
        role="status"
        className={`rounded-xl border border-gray-200 bg-white p-5 shadow-lg ${className}`}
      >
        <div className="flex items-center gap-2 text-[15px] font-bold text-[#0d7055]">
          <CheckCircle2 className="h-5 w-5" /> Thank you, we have your request
        </div>
        <p className="mt-2 text-sm text-[#1a1a1a]/70">
          Our care team will call you back shortly. For anything urgent, call or WhatsApp us now.
        </p>
        <ContactButtons topic={topic} className="mt-4" />
      </div>
    );
  }

  const field = (name) => ({
    id: `${uid}-${name}`,
    name,
    value: values[name],
    onChange: update,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${uid}-${name}-error` : undefined,
  });
  const fieldError = (name) =>
    errors[name] && (
      <p id={`${uid}-${name}-error`} className={errorClass}>
        {errors[name]}
      </p>
    );

  return (
    <div className={`rounded-xl border border-gray-200 bg-white p-5 shadow-lg ${className}`}>
      <h2 id={`${uid}-title`} className="text-[15px] font-bold text-[#1a1a1a]">
        {title}
      </h2>
      <p className="mt-1 text-xs text-[#1a1a1a]/60">
        {service ? `${service}: ` : ""}we call you back to arrange care.
      </p>

      <form className="mt-4 space-y-3" onSubmit={handleSubmit} noValidate aria-labelledby={`${uid}-title`}>
        <div>
          <label htmlFor={`${uid}-name`} className={labelClass}>Your name</label>
          <input type="text" autoComplete="name" maxLength={80} className={`${inputClass} ${borderClass(errors.name)}`} {...field("name")} />
          {fieldError("name")}
        </div>

        <div>
          <label htmlFor={`${uid}-phone`} className={labelClass}>Mobile number</label>
          <input type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={16} placeholder="10-digit mobile" className={`${inputClass} ${borderClass(errors.phone)}`} {...field("phone")} />
          {fieldError("phone")}
        </div>

        <div>
          <label htmlFor={`${uid}-area`} className={labelClass}>Area or locality</label>
          <input type="text" autoComplete="address-level3" maxLength={80} placeholder="e.g. your neighbourhood in Kolkata" className={`${inputClass} ${borderClass(errors.area)}`} {...field("area")} />
          {fieldError("area")}
        </div>

        {activeQuestion && (
          <fieldset aria-describedby={errors.answer ? `${uid}-answer-error` : undefined}>
            <legend className={labelClass}>{activeQuestion.label}</legend>
            <div className="flex flex-wrap gap-2">
              {activeQuestion.options.map((option) => (
                <label
                  key={option}
                  className={`cursor-pointer rounded-full border px-3.5 py-2 text-xs font-semibold transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#0d7055] ${
                    values.answer === option
                      ? "border-[#0d7055] bg-[#0d7055] text-white"
                      : `${errors.answer ? "border-red-500" : "border-gray-200"} bg-[#fafbf9] text-[#1a1a1a]/75 hover:border-[#0d7055]/50`
                  }`}
                >
                  <input
                    type="radio"
                    name="answer"
                    value={option}
                    checked={values.answer === option}
                    onChange={update}
                    className="sr-only"
                  />
                  {option}
                </label>
              ))}
            </div>
            {fieldError("answer")}
          </fieldset>
        )}

        {/* Honeypot: hidden from people and screen readers; bots fill it. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor={`${uid}-website`}>Leave this empty</label>
          <input type="text" id={`${uid}-website`} name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={update} />
        </div>

        <button
          type="submit"
          disabled={status === "sending"}
          aria-busy={status === "sending" || undefined}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#0d7055] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0a5243] disabled:cursor-wait disabled:opacity-70"
        >
          {status === "sending" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Sending…
            </>
          ) : (
            "Request a callback"
          )}
        </button>

        <div aria-live="polite">
          {status === "failed" && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-3">
              <p className="text-sm font-semibold text-red-700">
                Sorry, we couldn&apos;t send your request.
              </p>
              <p className="mt-1 text-xs text-red-700/90">
                Your details are still in the form, so you can try again, or reach us directly:
              </p>
              <ContactButtons topic={topic} className="mt-3" />
            </div>
          )}
        </div>

        <p className="text-[11px] leading-4 text-[#1a1a1a]/50">
          Please don&apos;t share a diagnosis or medical reports here; our team will ask what
          they need on the call. See our{" "}
          <Link to="/privacy" className="underline hover:text-[#0d7055]">Privacy Policy</Link> and{" "}
          <Link to="/terms" className="underline hover:text-[#0d7055]">Terms</Link>.
        </p>
      </form>
    </div>
  );
}
