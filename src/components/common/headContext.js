import { createContext } from "react";

// Set only while pre-rendering (src/entry-server.jsx): a function that
// receives the page's head tags from <Seo>, so they can be written into the
// static HTML. In the browser it is null and <Seo> updates the live head.
export const HeadContext = createContext(null);
