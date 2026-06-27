"use client";

import { useState } from "react";
import Link from "next/link";
import { use } from "react";
import {
  ArrowLeft,
  MapPin,
  MessageSquare,
  Star,
  Zap,
  Loader2,
  TrendingUp,
  AlertCircle,
  ThumbsUp,
  Target,
  Lightbulb,
  Users,
  RefreshCw,
} from "lucide-react";
import {
  mockBusinesses,
  mockReviews,
  mockRatingTrend,
  mockSentimentBreakdown,
  mockKeywords,
  mockCompetitors,
} from "@/lib/mockData";
import StarRating from "@/components/StarRating";
import SentimentBadge from "@/components/SentimentBadge";
import ReviewCard from "@/components/ReviewCard";
import InsightCard from "@/components/InsightCard";
import RatingChart from "@/components/RatingChart";
import DonutChart from "@/components/DonutChart";
import { generateInsights, type InsightResponse } from "@/lib/claude";

type Tab = "overview" | "reviews" | "insights" | "competitors";

const tabConfig: { id: Tab; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "reviews", label: "Reviews" },
  { id: "insights", label: "AI Insights" },
  { id: "competitors", label: "Competitors" },
];

export default function BusinessDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [reviewFilter, setReviewFilter] = useState({
    source: "all",
    sentiment: "all",
    rating: "all",
  });
  const [insightData, setInsightData] = useState<InsightResponse | null>(null);
  const [insightLoading, setInsightLoading] = useState(false);
  const [insightError, setInsightError] = useState<string | null>(null);

  const business = mockBusinesses.find((b) => b.id === id);
  const reviews = mockReviews.filter((r) => r.business_id === id);

  if (!business) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="text-zinc-500 text-lg">Business not found</div>
        <Link href="/businesses" className="text-blue-400 mt-2 inline-block hover:text-blue-300">
          ← Back to businesses
        </Link>
      </div>
    );
  }

  const filteredReviews = reviews.filter((r) => {
    const matchSource = reviewFilter.source === "all" || r.source === reviewFilter.source;
    const matchSentiment = reviewFilter.sentiment === "all" || r.sentiment === reviewFilter.sentiment;
    const matchRating =
      reviewFilter.rating === "all" ||
      (reviewFilter.rating === "5" && r.rating === 5) ||
      (reviewFilter.rating === "4" && r.rating === 4) ||
      (reviewFilter.rating === "3" && r.rating <= 3);
    return matchSource && matchSentiment && matchRating;
  });

  async function handleGenerateInsights() {
    if (!business) return;
    setInsightLoading(true);
    setInsightError(null);
    try {
      const reviewsForAPI = reviews.map((r) => ({
        rating: r.rating,
        text: r.text,
        source: r.source,
        sentiment: r.sentiment,
      }));
      const data = await generateInsights(business.name, reviewsForAPI);
      setInsightData(data);
    } catch (err) {
      setInsightError("Failed to generate insights. Please check your API key in settings.");
    } finally {
      setInsightLoading(false);
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back nav */}
      <Link
        href="/businesses"
        className="inline-flex items-center gap-1.5 text-zinc-500 hover:text-white text-sm mb-6 transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Businesses
      </Link>

      {/* Business Header */}
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-6 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="inline-block text-xs font-medium text-blue-400 bg-blue-600/10 border border-blue-600/20 px-2.5 py-1 rounded-full">
                {business.category}
              </span>
              <SentimentBadge sentiment={business.sentiment} />
            </div>
            <h1 className="text-2xl font-bold text-white mb-1">{business.name}</h1>
            <div className="flex items-center gap-1 text-zinc-500 text-sm">
              <MapPin className="w-3.5 h-3.5" />
              <span>{business.address}</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-center">
              <StarRating rating={business.avg_rating} size="lg" showNumber={false} />
              <div className="text-2xl font-bold text-white mt-1">{business.avg_rating}</div>
              <div className="text-zinc-500 text-xs">avg rating</div>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 rounded-xl bg-blue-600/10 border border-blue-600/20 flex items-center justify-center mx-auto mb-1">
                <MessageSquare className="w-5 h-5 text-blue-400" />
              </div>
              <div className="text-2xl font-bold text-white">{business.total_reviews}</div>
              <div className="text-zinc-500 text-xs">reviews</div>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center mx-auto mb-1">
                <TrendingUp className="w-5 h-5 text-green-400" />
              </div>
              <div className="text-2xl font-bold text-white">{business.sentiment_score}%</div>
              <div className="text-zinc-500 text-xs">sentiment</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 bg-[#111111] border border-[#1a1a1a] rounded-xl p-1 mb-6 w-fit">
        {tabConfig.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? "bg-blue-600 text-white"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === "overview" && (
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Rating Trend */}
            <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-5">
              <h3 className="text-white font-semibold text-sm mb-1">Rating Trend</h3>
              <p className="text-zinc-500 text-xs mb-4">Last 6 months</p>
              <RatingChart data={mockRatingTrend} />
            </div>

            {/* Keywords */}
            <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-5">
              <h3 className="text-white font-semibold text-sm mb-4">Top Keywords</h3>
              <div className="flex flex-wrap gap-2">
                {mockKeywords.map((kw) => {
                  const opacity = 0.4 + (kw.count / 100) * 0.6;
                  const size = kw.count > 60 ? "text-base" : kw.count > 40 ? "text-sm" : "text-xs";
                  return (
                    <span
                      key={kw.word}
                      className={`${size} font-medium px-3 py-1.5 rounded-full bg-blue-600/10 border border-blue-600/20 text-blue-400 cursor-default hover:bg-blue-600/20 transition-colors`}
                      style={{ opacity }}
                      title={`Mentioned ${kw.count} times`}
                    >
                      {kw.word}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {/* Sentiment Breakdown */}
            <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-5">
              <h3 className="text-white font-semibold text-sm mb-4">Sentiment Breakdown</h3>
              <DonutChart data={mockSentimentBreakdown} />
            </div>

            {/* Quick Stats */}
            <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-5">
              <h3 className="text-white font-semibold text-sm mb-4">Quick Stats</h3>
              <div className="space-y-3">
                {[
                  { label: "5-star reviews", value: "41%", color: "text-green-400" },
                  { label: "Response rate", value: "68%", color: "text-blue-400" },
                  { label: "Repeat mentions", value: "23", color: "text-yellow-400" },
                  { label: "Avg review length", value: "142 words", color: "text-purple-400" },
                ].map((stat) => (
                  <div key={stat.label} className="flex justify-between items-center">
                    <span className="text-zinc-500 text-sm">{stat.label}</span>
                    <span className={`text-sm font-semibold ${stat.color}`}>{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "reviews" && (
        <div>
          {/* Review Filters */}
          <div className="flex flex-wrap gap-2 mb-5">
            <FilterPill
              label="Source"
              options={["all", "google", "yelp"]}
              value={reviewFilter.source}
              onChange={(v) => setReviewFilter({ ...reviewFilter, source: v })}
            />
            <FilterPill
              label="Sentiment"
              options={["all", "Positive", "Neutral", "Negative"]}
              value={reviewFilter.sentiment}
              onChange={(v) => setReviewFilter({ ...reviewFilter, sentiment: v })}
            />
            <FilterPill
              label="Rating"
              options={["all", "5", "4", "3"]}
              value={reviewFilter.rating}
              onChange={(v) => setReviewFilter({ ...reviewFilter, rating: v })}
              displayMap={{ all: "All", "5": "5 stars", "4": "4 stars", "3": "≤3 stars" }}
            />
          </div>

          <div className="space-y-3">
            {filteredReviews.length === 0 ? (
              <div className="text-center py-12 text-zinc-500">No reviews match these filters</div>
            ) : (
              filteredReviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))
            )}
          </div>
        </div>
      )}

      {activeTab === "insights" && (
        <div>
          {!insightData && !insightLoading && (
            <div className="bg-gradient-to-br from-blue-600/10 to-purple-600/5 border border-blue-600/20 rounded-2xl p-8 text-center mb-6">
              <div className="w-14 h-14 rounded-2xl bg-blue-600/20 border border-blue-600/30 flex items-center justify-center mx-auto mb-4">
                <Zap className="w-7 h-7 text-blue-400" />
              </div>
              <h2 className="text-white font-semibold text-xl mb-2">Generate AI Insights</h2>
              <p className="text-zinc-400 text-sm mb-6 max-w-md mx-auto">
                Let Claude analyze all {reviews.length} reviews to surface patterns, complaints, praise, and recommended actions for {business.name}.
              </p>
              <button
                onClick={handleGenerateInsights}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-500 transition-colors"
              >
                <Zap className="w-4 h-4" />
                Generate Insights
              </button>
            </div>
          )}

          {insightLoading && (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="w-8 h-8 text-blue-400 animate-spin mb-4" />
              <p className="text-zinc-400 text-sm">Analyzing reviews with Claude...</p>
              <p className="text-zinc-600 text-xs mt-1">This may take a few seconds</p>
            </div>
          )}

          {insightError && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 mb-4 flex items-start gap-3">
              <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-red-400 text-sm font-medium">Error generating insights</div>
                <div className="text-red-400/70 text-xs mt-0.5">{insightError}</div>
              </div>
            </div>
          )}

          {insightData && (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-white font-semibold">AI-Generated Analysis</h2>
                <button
                  onClick={handleGenerateInsights}
                  disabled={insightLoading}
                  className="flex items-center gap-1.5 text-zinc-500 hover:text-white text-xs transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Regenerate
                </button>
              </div>

              {/* Summary */}
              <div className="bg-[#111111] border border-[#1a1a1a] rounded-xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                    <Star className="w-4 h-4 text-blue-400" />
                  </div>
                  <h3 className="text-white font-semibold text-sm">Summary</h3>
                </div>
                <p className="text-zinc-300 text-sm leading-relaxed">{insightData.summary}</p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <InsightCard
                  title="Top Complaints"
                  icon={AlertCircle}
                  items={insightData.top_complaints}
                  accentColor="red"
                />
                <InsightCard
                  title="Top Praise"
                  icon={ThumbsUp}
                  items={insightData.top_praise}
                  accentColor="green"
                />
                <InsightCard
                  title="Gaps vs Competitors"
                  icon={Target}
                  items={insightData.competitor_gaps}
                  accentColor="yellow"
                />
                <InsightCard
                  title="Recommended Actions"
                  icon={Lightbulb}
                  items={insightData.recommended_actions}
                  accentColor="blue"
                />
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === "competitors" && (
        <div>
          <h2 className="text-white font-semibold text-lg mb-4">Competitor Comparison</h2>
          <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#1a1a1a]">
                  <th className="text-left px-5 py-3.5 text-zinc-500 text-xs font-medium uppercase tracking-wider">
                    Business
                  </th>
                  <th className="text-left px-5 py-3.5 text-zinc-500 text-xs font-medium uppercase tracking-wider">
                    Avg Rating
                  </th>
                  <th className="text-left px-5 py-3.5 text-zinc-500 text-xs font-medium uppercase tracking-wider">
                    Total Reviews
                  </th>
                  <th className="text-left px-5 py-3.5 text-zinc-500 text-xs font-medium uppercase tracking-wider">
                    Sentiment
                  </th>
                  <th className="text-left px-5 py-3.5 text-zinc-500 text-xs font-medium uppercase tracking-wider">
                    Top Complaint
                  </th>
                </tr>
              </thead>
              <tbody>
                {/* Current business row */}
                <tr className="border-b border-[#1a1a1a] bg-blue-600/5">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <span className="text-white font-semibold text-sm">{business.name}</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-blue-600/20 text-blue-400 border border-blue-600/30 font-medium">
                        You
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <StarRating rating={business.avg_rating} size="sm" />
                  </td>
                  <td className="px-5 py-4 text-zinc-300 text-sm">
                    {business.total_reviews.toLocaleString()}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-16 bg-zinc-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-green-500 rounded-full"
                          style={{ width: `${business.sentiment_score}%` }}
                        />
                      </div>
                      <span className="text-zinc-300 text-xs">{business.sentiment_score}%</span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-zinc-500 text-sm">Wait times, booking issues</td>
                </tr>

                {mockCompetitors.map((comp) => (
                  <tr key={comp.id} className="border-b border-[#1a1a1a] last:border-0 hover:bg-white/2 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <Users className="w-3.5 h-3.5 text-zinc-600" />
                        <span className="text-zinc-300 text-sm">{comp.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <StarRating rating={comp.avg_rating} size="sm" />
                    </td>
                    <td className="px-5 py-4 text-zinc-400 text-sm">
                      {comp.total_reviews.toLocaleString()}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-16 bg-zinc-800 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              comp.sentiment_score >= 80
                                ? "bg-green-500"
                                : comp.sentiment_score >= 60
                                ? "bg-yellow-500"
                                : "bg-red-500"
                            }`}
                            style={{ width: `${comp.sentiment_score}%` }}
                          />
                        </div>
                        <span className="text-zinc-400 text-xs">{comp.sentiment_score}%</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-zinc-500 text-sm">{comp.top_complaint}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

function FilterPill({
  label,
  options,
  value,
  onChange,
  displayMap,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
  displayMap?: Record<string, string>;
}) {
  return (
    <div className="flex items-center gap-1 bg-[#111111] border border-[#1a1a1a] rounded-lg p-1">
      {options.map((opt) => (
        <button
          key={opt}
          onClick={() => onChange(opt)}
          className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors capitalize whitespace-nowrap ${
            value === opt
              ? "bg-blue-600 text-white"
              : "text-zinc-400 hover:text-white"
          }`}
        >
          {displayMap?.[opt] ?? opt}
        </button>
      ))}
    </div>
  );
}
