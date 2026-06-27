"use client";

import Link from "next/link";
import { MapPin, MessageSquare, TrendingUp, ArrowRight } from "lucide-react";
import SentimentBadge from "./SentimentBadge";
import StarRating from "./StarRating";

type BusinessCardProps = {
  business: {
    id: string;
    name: string;
    category: string;
    city: string;
    address: string;
    avg_rating: number;
    total_reviews: number;
    sentiment: string;
    sentiment_score: number;
  };
};

export default function BusinessCard({ business }: BusinessCardProps) {
  return (
    <div className="group relative bg-[#111111] border border-[#1a1a1a] rounded-2xl p-5 hover:border-blue-600/40 transition-all duration-200 hover:shadow-lg hover:shadow-blue-600/5">
      <div className="flex items-start justify-between mb-4">
        <div>
          <span className="inline-block text-xs font-medium text-blue-400 bg-blue-600/10 border border-blue-600/20 px-2 py-0.5 rounded-full mb-2">
            {business.category}
          </span>
          <h3 className="text-white font-semibold text-base leading-tight">
            {business.name}
          </h3>
          <div className="flex items-center gap-1 mt-1">
            <MapPin className="w-3 h-3 text-zinc-500" />
            <span className="text-zinc-500 text-xs">{business.city}</span>
          </div>
        </div>
        <SentimentBadge sentiment={business.sentiment} size="sm" />
      </div>

      <div className="flex items-center gap-4 mb-4">
        <StarRating rating={business.avg_rating} size="sm" />
        <div className="flex items-center gap-1 text-zinc-500 text-xs">
          <MessageSquare className="w-3 h-3" />
          <span>{business.total_reviews.toLocaleString()} reviews</span>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs text-zinc-500">Sentiment Score</span>
          <span className="text-xs font-semibold text-zinc-300">
            {business.sentiment_score}%
          </span>
        </div>
        <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              business.sentiment_score >= 70
                ? "bg-green-500"
                : business.sentiment_score >= 40
                ? "bg-yellow-500"
                : "bg-red-500"
            }`}
            style={{ width: `${business.sentiment_score}%` }}
          />
        </div>
      </div>

      <Link
        href={`/businesses/${business.id}`}
        className="flex items-center justify-center gap-2 w-full py-2 px-4 rounded-xl bg-blue-600/10 border border-blue-600/20 text-blue-400 text-sm font-medium hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-150 group-hover:shadow-sm"
      >
        View Insights
        <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    </div>
  );
}
