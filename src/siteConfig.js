// The one public address of the site. Canonical tags, Open Graph URLs,
// JSON-LD and the sitemap are all built from it, so they match on every
// host (live, Netlify preview, localhost) and on the server and in the
// browser alike (pre-rendered HTML must hydrate without mismatches).
export const SITE_URL = "https://www.healthcross.org";
export const SITE_NAME = "Health Cross Organization";

// "/about" -> "https://www.healthcross.org/about". Paths never get a
// trailing slash; the home page is "https://www.healthcross.org/".
export const absoluteUrl = (path = "/") => new URL(path, SITE_URL).href;
