import { FileWarning } from "lucide-react";
import Seo from "../components/common/Seo";
import PageHeader from "../components/common/PageHeader";
import { PostDate } from "../components/blog/BlogCard";
import { legalPages } from "../data/legalPages";

// /privacy and /terms. A page not yet approved by the client's legal review
// shows a "Draft" notice and is kept out of search (noindex, not in the
// sitemap).
export default function LegalPage({ page }) {
  const { path, title, description, approved, lastUpdated, sections } = legalPages[page];

  return (
    <div className="bg-[#fafbf9] text-[#1a1a1a]">
      <Seo title={title} description={description} path={path} noindex={!approved} />
      <PageHeader title={title} description={description} crumbs={[{ label: title }]} />
      <div className="mx-auto max-w-[760px] px-4 py-10 sm:px-6">
        {!approved && (
          <p className="mb-8 flex gap-2 rounded-lg border border-[#d4a574]/50 bg-[#fff8e1] p-4 text-sm text-[#1a1a1a]/80">
            <FileWarning className="mt-0.5 h-4 w-4 shrink-0 text-[#b07a3c]" />
            <span>
              <strong>Draft.</strong> This page is awaiting legal review and may change.
            </span>
          </p>
        )}
        {lastUpdated && (
          <p className="mb-6 text-xs text-[#1a1a1a]/60">
            Last updated <PostDate date={lastUpdated} />
          </p>
        )}
        {sections.map((section) => (
          <section key={section.heading} className="mb-8">
            <h2 className="text-lg font-bold">{section.heading}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="mt-3 text-[15px] leading-7 text-[#1a1a1a]/75">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
