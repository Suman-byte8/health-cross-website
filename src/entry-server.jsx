/* eslint-disable react-refresh/only-export-components -- build-time only, never hot-reloaded */
// Build-time renderer, used only by scripts/prerender.mjs (never shipped to
// the browser). Renders one URL of the app to HTML and returns the head tags
// the page's <Seo> asked for.
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App.jsx";
import { HeadContext } from "./components/common/headContext";

export { publicRoutes } from "./routes";
export { SITE_URL } from "./siteConfig";
export { serviceDetails } from "./data/serviceDetails";
export { serviceSlugs, getService } from "./data/services";
export { blogs } from "./data/blogs";

export function render(url) {
  let head = null;
  const html = renderToString(
    <StrictMode>
      <HeadContext.Provider value={(tags) => (head = tags)}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </HeadContext.Provider>
    </StrictMode>
  );
  return { html, head };
}
