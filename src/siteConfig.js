// The one public address of the site. Canonical tags, Open Graph URLs,
// JSON-LD and the sitemap are all built from it, so they match on every
// host (live, Netlify preview, localhost) and on the server and in the
// browser alike (pre-rendered HTML must hydrate without mismatches).
export const SITE_URL = "https://www.healthcross.org";
export const SITE_NAME = "Health Cross Organization";

// The stable @id of the organization's MedicalBusiness entry (on the home
// page). Services, clinicians, offers and articles point at it.
export const ORG_ID = "https://www.healthcross.org/#organization";
export const orgRef = { "@type": "MedicalBusiness", "@id": ORG_ID, name: SITE_NAME };

// "/about" -> "https://www.healthcross.org/about". Paths never get a
// trailing slash; the home page is "https://www.healthcross.org/".
export const absoluteUrl = (path = "/") => new URL(path, SITE_URL).href;
