// Sending a lead to the Google Apps Script web app (apps-script/lead-capture.gs).
//
// The web app URL is set at build time as VITE_LEAD_ENDPOINT (a GitHub
// Actions variable for the live build). It is a public URL, not a secret:
// the script itself validates every request. When it is not set, the lead
// form is not shown and visitors get the call and WhatsApp buttons instead.

export const LEAD_ENDPOINT = (import.meta.env.VITE_LEAD_ENDPOINT || "").trim();

// A 10-digit Indian mobile number starting with 6-9. Spaces, dashes, a
// leading 0 or +91 are accepted and removed.
export const normalizeMobile = (value) => {
  const digits = String(value || "").replace(/\D/g, "");
  const local = digits.length === 12 && digits.startsWith("91")
    ? digits.slice(2)
    : digits.length === 11 && digits.startsWith("0")
      ? digits.slice(1)
      : digits;
  return /^[6-9]\d{9}$/.test(local) ? local : null;
};

export const validateLead = ({ name, phone, area, answer }, needsAnswer) => {
  const errors = {};
  const trimmedName = name.trim();
  if (trimmedName.length < 2) errors.name = "Please enter your name.";
  else if (trimmedName.length > 80) errors.name = "Please keep your name under 80 characters.";
  if (!phone.trim()) errors.phone = "Please enter your mobile number.";
  else if (!normalizeMobile(phone))
    errors.phone = "Please enter a 10-digit Indian mobile number starting with 6, 7, 8 or 9.";
  if (area.trim().length < 2) errors.area = "Please enter your area or locality.";
  else if (area.trim().length > 80) errors.area = "Please keep the area under 80 characters.";
  if (needsAnswer && !answer) errors.answer = "Please choose an option.";
  return errors;
};

// Resolves only when the script confirms the row was saved ({ ok: true }).
// Anything else (network error, timeout, a refusal) rejects, so the form
// never shows success for a lead that was not stored.
export const submitLead = async (payload, { timeoutMs = 20000 } = {}) => {
  if (!LEAD_ENDPOINT) throw new Error("Lead endpoint is not configured.");
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    // text/plain keeps this a "simple" request: Apps Script cannot answer a
    // CORS preflight, so a JSON content type would be blocked.
    const response = await fetch(LEAD_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      signal: controller.signal,
      redirect: "follow",
    });
    if (!response.ok) throw new Error(`Save failed (${response.status}).`);
    const result = await response.json();
    if (result?.ok !== true) throw new Error(result?.error || "Save not confirmed.");
    return result;
  } finally {
    clearTimeout(timer);
  }
};
