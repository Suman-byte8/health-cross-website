import { ShieldCheck } from "lucide-react";
import { PostDate } from "../blog/BlogCard";

// Optional "Reviewed by" / "Last reviewed" line for service and blog pages.

// "Reviewed by <name> · Last reviewed <date>". Each part is shown only when
// filled in; with neither, nothing is rendered.
const ReviewInfo = ({ reviewedBy, lastReviewed, className = "" }) => {
  if (!reviewedBy && !lastReviewed) return null;
  return (
    <p className={`flex flex-wrap items-center gap-x-4 gap-y-1 ${className}`}>
      <ShieldCheck aria-hidden="true" className="h-4 w-4 shrink-0" />
      {reviewedBy && <span>Reviewed by {reviewedBy}</span>}
      {lastReviewed && (
        <span>
          Last reviewed <PostDate date={lastReviewed} />
        </span>
      )}
    </p>
  );
};

export default ReviewInfo;
