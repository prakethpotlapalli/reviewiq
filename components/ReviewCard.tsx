import { Calendar, User } from "lucide-react";
import StarRating from "./StarRating";
import SentimentBadge from "./SentimentBadge";

type ReviewCardProps = {
  review: {
    id: string;
    source: string;
    rating: number;
    text: string;
    author: string;
    review_date: string;
    sentiment: string;
  };
};

function SourceBadge({ source }: { source: string }) {
  if (source === "google") {
    return (
      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium bg-blue-500/10 border border-blue-500/20 text-blue-400">
        <span className="font-bold">G</span> Google
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium bg-red-500/10 border border-red-500/20 text-red-400">
      <span className="font-bold">Y</span> Yelp
    </span>
  );
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <div className="bg-[#111111] border border-[#1a1a1a] rounded-xl p-4 hover:border-zinc-700 transition-colors">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2 flex-wrap">
          <SourceBadge source={review.source} />
          <StarRating rating={review.rating} size="sm" />
        </div>
        <SentimentBadge sentiment={review.sentiment} size="sm" />
      </div>

      <p className="text-zinc-300 text-sm leading-relaxed mb-3">{review.text}</p>

      <div className="flex items-center gap-4 text-xs text-zinc-500">
        <div className="flex items-center gap-1">
          <User className="w-3 h-3" />
          <span>{review.author}</span>
        </div>
        <div className="flex items-center gap-1">
          <Calendar className="w-3 h-3" />
          <span>{new Date(review.review_date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
        </div>
      </div>
    </div>
  );
}
