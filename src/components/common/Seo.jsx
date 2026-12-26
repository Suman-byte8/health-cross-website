import { useContext, useEffect } from "react";
import { HeadContext } from "./headContext";
import { SITE_NAME, absoluteUrl } from "../../siteConfig";

function upsertMeta(attr, key, content) {
  let tag = document.querySelector(`meta[${attr}="${key}"]`);
  if (!content) {
    tag?.remove();
    return;
  }
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function upsertCanonical(href) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!href) {
    link?.remove();
    return;
  }
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

// Everything the page's <head> needs, computed the same way at build time
// and in the browser. `path` is the page's own URL path; leave it out (as
// the 404 page does) for a page that must not have a canonical URL.
function headTags({ title, description, path, image, type = "website", noindex = false }) {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
  return {
    title: fullTitle,
    description,
    url: path ? absoluteUrl(path) : null,
    image: image ? absoluteUrl(image) : null,
    type,
    noindex,
  };
}

/**
 * Per-page head tags. While pre-rendering, the tags are handed to the build
 * script (through HeadContext) and written into each page's static HTML.
 * In the browser, the live head is kept in sync as the visitor navigates.
 */
const Seo = (props) => {
  const collect = useContext(HeadContext);
  const head = headTags(props);
  if (collect) collect(head);

  const { title, description, url, image, type, noindex } = head;
  useEffect(() => {
    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("name", "robots", noindex ? "noindex" : null);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:type", type);
    upsertMeta("property", "og:url", url);
    if (image) upsertMeta("property", "og:image", image);
    upsertCanonical(url);
  }, [title, description, url, image, type, noindex]);

  return null;
};

export default Seo;
