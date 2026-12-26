// Pre-renders every public route to its own static HTML file, after
// `vite build` (browser bundle -> dist/) and `vite build --ssr`
// (renderer -> dist-server/). Run through `npm run build`.
//
// Each page gets its own <title>, meta description, canonical URL, Open
// Graph tags, body HTML and JSON-LD, so crawlers that don't run JavaScript
// see the real page. In the browser, React hydrates the HTML in place.
//
// Also writes dist/404.html (returned by the server, with a 404 status, for
// any URL that isn't a page) and dist/sitemap.xml from the same route list.
//
// Output layout (served without ".html" by public/.htaccess):
//   /                 -> dist/index.html
//   /about            -> dist/about.html
//   /services/<slug>  -> dist/services/<slug>.html
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "..");
const distDir = join(root, "dist");
const serverEntry = join(root, "dist-server", "entry-server.js");

const { render, publicRoutes, SITE_URL, serviceDetails, serviceSlugs, getService, blogs } = await import(pathToFileURL(serverEntry).href);
const template = await readFile(join(distDir, "index.html"), "utf8");

const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const fileFor = (path) => (path === "/" ? "index.html" : `${path.slice(1)}.html`);

// Swaps one tag of the template for the page's own (or drops it). Throws if
// the template no longer contains it, so a template edit can't silently
// leave every page with the home page's tags.
function replaceTag(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`index.html is missing ${pattern}`);
  return html.replace(pattern, () => replacement);
}

function buildPage(body, head, { notFound = false } = {}) {
  const meta = (attr, key, content) =>
    content ? `<meta ${attr}="${key}" content="${escapeHtml(content)}" />` : "";

  let html = template;
  html = replaceTag(html, /<title>[^<]*<\/title>/, `<title>${escapeHtml(head.title)}</title>`);
  html = replaceTag(html, /<meta name="description"[^>]*>/, meta("name", "description", head.description));
  html = replaceTag(html, /<meta property="og:type"[^>]*>/, meta("property", "og:type", head.type));
  html = replaceTag(html, /<meta property="og:title"[^>]*>/, meta("property", "og:title", head.title));
  html = replaceTag(
    html,
    /<meta property="og:description"[^>]*>/,
    meta("property", "og:description", head.description)
  );

  const extra = [
    head.url && `<link rel="canonical" href="${escapeHtml(head.url)}" />`,
    meta("property", "og:url", head.url),
    meta("property", "og:image", head.image),
    head.noindex && meta("name", "robots", "noindex"),
  ].filter(Boolean);
  html = replaceTag(html, /<\/head>/, `    ${extra.join("\n    ")}\n  </head>`);

  const rootTag = notFound ? '<div id="root" data-not-found>' : '<div id="root">';
  return replaceTag(html, /<div id="root"><\/div>/, `${rootTag}${body}</div>`);
}

// Text that must never reach a live page.
const PLACEHOLDER = /\[(?:placeholder|todo|tbd|tbc|insert|add|your)\b[^\]]*\]|lorem ipsum|\bTODO\b/i;

const decodeHtml = (text) =>
  text.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const typesIn = (node) =>
  node && typeof node === "object"
    ? [...[node["@type"]].flat().filter(Boolean), ...Object.values(node).flatMap(typesIn)]
    : [];

// Every JSON-LD block must parse; FAQPage questions and answers must be the
// ones visible on the page; no Review or AggregateRating for Health Cross.
function checkStructuredData(html) {
  const problems = [];
  const visible = decodeHtml(html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " "));
  for (const [, raw] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    let data;
    try {
      data = JSON.parse(raw);
    } catch {
      problems.push("invalid JSON-LD");
      continue;
    }
    for (const node of [data].flat()) {
      if (node["@context"] !== "https://schema.org") problems.push("JSON-LD without @context");
      const types = typesIn(node);
      if (types.includes("Review") || types.includes("AggregateRating")) problems.push("Review/AggregateRating structured data");
      if (node["@type"] === "FAQPage") {
        for (const { name, acceptedAnswer } of node.mainEntity) {
          if (!visible.includes(name) || !visible.includes(acceptedAnswer.text)) problems.push(`FAQ not visible on page: "${name}"`);
        }
      }
    }
  }
  return problems;
}

// Fails the build if a page lost something crawlers rely on.
function checkPage(path, html, head) {
  const problems = [];
  const placeholder = html.match(PLACEHOLDER) ?? [head?.title, head?.description].join(" ").match(PLACEHOLDER);
  if (placeholder) problems.push(`placeholder text "${placeholder[0]}"`);
  if (!head) problems.push("no <Seo> on the page");
  else {
    if (!head.title) problems.push("no title");
    if (!head.description) problems.push("no meta description");
  }
  const h1s = html.match(/<h1[\s>]/g)?.length ?? 0;
  if (h1s !== 1) problems.push(`${h1s} <h1> elements (expected 1)`);
  problems.push(...checkStructuredData(html));
  if (problems.length) throw new Error(`Pre-render of ${path}: ${problems.join(", ")}`);
}

// src/data/serviceDetails.jsx: one entry per service, valid FAQs and
// prices, and copy published only with a reviewer and a review date.
for (const slug of serviceSlugs) {
  if (!serviceDetails[slug]) throw new Error(`serviceDetails: no entry for service "${slug}"`);
}
for (const [slug, details] of Object.entries(serviceDetails)) {
  const where = `serviceDetails["${slug}"]`;
  if (!serviceSlugs.includes(slug)) throw new Error(`serviceDetails: "${slug}" is not a service slug`);
  const faqs = details.draft?.faqs ?? [];
  for (const faq of faqs) {
    if (!faq.q?.trim() || !faq.a?.trim()) throw new Error(`${where}: FAQ without q or a`);
  }
  if (faqs.length > 0 && (faqs.length < 4 || faqs.length > 6)) {
    throw new Error(`${where}: ${faqs.length} FAQs (expected 4-6)`);
  }
  if (details.price != null && typeof details.price.amount !== "number") {
    throw new Error(`${where}: price.amount must be a number`);
  }
  if (details.approved && (!details.reviewedBy?.trim() || !details.lastReviewed?.trim())) {
    throw new Error(`${where}: approved copy needs reviewedBy and lastReviewed`);
  }
}

// No two service pages may share an FAQ set or their main text, in what is
// published now and in the drafts awaiting review.
const assertUnique = (label, entries) => {
  const seen = new Map();
  for (const [slug, key] of entries) {
    if (!key) continue;
    if (seen.has(key)) throw new Error(`Service pages "${seen.get(key)}" and "${slug}" have the same ${label}`);
    seen.set(key, slug);
  }
};
const published = serviceSlugs.map((slug) => [slug, getService(slug)]);
assertUnique("main text", published.map(([slug, s]) => [slug, [s.answer, ...s.included].join("|")]));
assertUnique("FAQs", published.map(([slug, s]) => [slug, s.faqs.map((f) => f.q).sort().join("|")]));
const drafts = Object.entries(serviceDetails).map(([slug, d]) => [slug, d.draft ?? {}]);
assertUnique("draft answer", drafts.map(([slug, d]) => [slug, d.answer]));
assertUnique("draft FAQs", drafts.map(([slug, d]) => [slug, (d.faqs ?? []).map((f) => f.q).sort().join("|")]));

// "Last reviewed" must be a real date (it is published as an ISO date).
for (const [name, { lastReviewed }] of [
  ...Object.entries(serviceDetails),
  ...blogs.map((post) => [`blog ${post.slug}`, post]),
]) {
  if (lastReviewed && Number.isNaN(Date.parse(lastReviewed))) {
    throw new Error(`${name}: lastReviewed "${lastReviewed}" is not a date`);
  }
}

await rm(join(distDir, "services"), { recursive: true, force: true });
await rm(join(distDir, "blogs"), { recursive: true, force: true });

const titles = new Map();
for (const { path, noindex } of publicRoutes) {
  const { html, head } = render(path);
  checkPage(path, html, head);
  if (Boolean(head.noindex) !== Boolean(noindex)) {
    throw new Error(`Pre-render of ${path}: noindex is ${Boolean(head.noindex)}, routes.js says ${Boolean(noindex)}`);
  }
  if (head.url !== new URL(path, SITE_URL).href) {
    throw new Error(`Pre-render of ${path}: canonical is ${head.url}`);
  }
  if (titles.has(head.title)) {
    throw new Error(`Pre-render of ${path}: same title as ${titles.get(head.title)}`);
  }
  titles.set(head.title, path);

  const file = join(distDir, fileFor(path));
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, buildPage(html, head));
}

// 404.html: the app's "page not found" page, rendered for a URL no route
// matches. Marked so the browser renders it fresh instead of hydrating: the
// same file is served for many different URLs.
{
  const { html, head } = render("/this-page-does-not-exist");
  checkPage("404.html", html, head);
  if (head.url || !head.noindex) throw new Error("404.html must be noindex with no canonical");
  await writeFile(join(distDir, "404.html"), buildPage(html, head, { notFound: true }));
}

// sitemap.xml: exactly the pages just written, at their canonical URLs.
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...publicRoutes.filter(({ noindex }) => !noindex).map(
    ({ path, lastmod }) =>
      `  <url><loc>${escapeHtml(new URL(path, SITE_URL).href)}</loc>${
        lastmod ? `<lastmod>${lastmod}</lastmod>` : ""
      }</url>`
  ),
  "</urlset>",
  "",
].join("\n");
await writeFile(join(distDir, "sitemap.xml"), sitemap);

console.log(
  `Pre-rendered ${publicRoutes.length} pages and sitemap.xml (${publicRoutes.filter((r) => !r.noindex).length} URLs).`
);
