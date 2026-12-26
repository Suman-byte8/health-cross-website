import { serviceCardsData, serviceGridData } from "./data/homeData";
import { blogs } from "./data/blogs";
import { postPath, toIsoDate } from "./components/blog/blogUtils";

// Every public page, built from the same data the pages render, so a new
// service or blog post is pre-rendered and added to the sitemap on the next
// build with no other change. `lastmod` is only given where the data has a
// real date (blog posts); other pages leave it out rather than guess.
export const publicRoutes = [
  { path: "/" },
  { path: "/about" },
  { path: "/services" },
  ...[...serviceCardsData, ...serviceGridData].map((s) => ({ path: `/services/${s.slug}` })),
  { path: "/subscription" },
  { path: "/contact" },
  { path: "/blogs" },
  ...blogs.map((post) => ({
    path: postPath(post),
    lastmod: toIsoDate(post.updated) ?? toIsoDate(post.date),
  })),
];
