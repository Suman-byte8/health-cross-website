// Ad click IDs and UTM tags, kept while the visitor moves between pages so a
// lead sent from any page still carries where the visit came from.
//
// They are read from the URL of whichever page the visitor lands on and kept
// in localStorage for 90 days (Google Ads click IDs are valid that long). A
// later visit that carries new tags replaces the stored ones.

export const ATTRIBUTION_KEYS = [
  "gclid",
  "gbraid",
  "wbraid",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
];

const STORAGE_KEY = "hc_attribution";
const MAX_AGE_MS = 90 * 24 * 60 * 60 * 1000;

const readStore = () => {
  try {
    const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "null");
    if (!stored || Date.now() - stored.savedAt > MAX_AGE_MS) return {};
    return stored.values || {};
  } catch {
    return {};
  }
};

// Called on every route change: stores any click IDs or UTM tags in the URL.
export const captureAttribution = (search = window.location.search) => {
  const params = new URLSearchParams(search);
  const found = {};
  for (const key of ATTRIBUTION_KEYS) {
    const value = params.get(key);
    if (value) found[key] = value.slice(0, 300);
  }
  if (Object.keys(found).length === 0) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ savedAt: Date.now(), values: found }));
  } catch {
    // Storage blocked (private mode): the tags still go with this page's lead.
  }
};

// The stored tags, with any in the current URL taking precedence.
export const getAttribution = () => {
  const values = { ...readStore() };
  const params = new URLSearchParams(window.location.search);
  for (const key of ATTRIBUTION_KEYS) {
    if (params.get(key)) values[key] = params.get(key).slice(0, 300);
  }
  return Object.fromEntries(ATTRIBUTION_KEYS.map((key) => [key, values[key] || ""]));
};
