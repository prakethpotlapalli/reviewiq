"use client";

import { useState } from "react";
import Link from "next/link";
import {
  MessageSquare,
  Star,
  Building2,
  TrendingUp,
  Search,
  ArrowUpRight,
  ArrowRight,
  Zap,
  ChevronRight,
} from "lucide-react";
import { mockStats, mockActivityFeed, mockBusinesses } from "@/lib/mockData";
import SentimentBadge from "@/components/SentimentBadge";
import StarRating from "@/components/StarRating";

function StatCard({
  label,
  value,
  sub,
  icon: Icon,
  trend,
  accentColor,
}: {
  label: string;
  value: string | number;
  sub?: string;
  icon: React.ElementType;
  trend?: string;
  accentColor: string;
}) {
  return (
    <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-5 hover:border-[#2a2a2a] transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${accentColor}`}>
          <Icon className="w-5 h-5" />
        </div>
        {trend && (
          <span className="text-green-400 text-xs font-medium flex items-center gap-0.5">
            <ArrowUpRight className="w-3 h-3" />
            {trend}
          </span>
        )}
      </div>
      <div className="text-2xl font-bold text-white mb-0.5">{value}</div>
      <div className="text-zinc-500 text-sm">{label}</div>
      {sub && <div className="text-zinc-600 text-xs mt-0.5">{sub}</div>}
    </div>
  );
}

function SourceBadgeSmall({ source }: { source: string }) {
  if (source === "google") {
    return (
      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
        G
      </span>
    );
  }
  return (
    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-red-500/10 text-red-400 border border-red-500/20">
      Y
    </span>
  );
}

export default function DashboardPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredBusinesses = mockBusinesses.filter(
    (b) =>
      b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-blue-400 text-sm font-medium">Good morning</span>
          <span className="text-zinc-500 text-sm">— here&apos;s what&apos;s happening</span>
        </div>
        <h1 className="text-3xl font-bold text-white">Dashboard Overview</h1>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          label="Total Reviews"
          value={mockStats.totalReviews.toLocaleString()}
          sub={`+${mockStats.reviewsThisWeek} this week`}
          icon={MessageSquare}
          trend="+12%"
          accentColor="bg-blue-600/10 border border-blue-600/20 text-blue-400"
        />
        <StatCard
          label="Avg Rating"
          value={mockStats.avgRating.toFixed(1)}
          sub="Across all businesses"
          icon={Star}
          trend={`+${mockStats.ratingChange}`}
          accentColor="bg-yellow-500/10 border border-yellow-500/20 text-yellow-400"
        />
        <StatCard
          label="Businesses Tracked"
          value={mockStats.businessesTracked}
          sub="Across 1 city"
          icon={Building2}
          accentColor="bg-purple-500/10 border border-purple-500/20 text-purple-400"
        />
        <StatCard
          label="Sentiment Score"
          value={`${mockStats.sentimentScore}%`}
          sub="Overall positive"
          icon={TrendingUp}
          trend="+5pts"
          accentColor="bg-green-500/10 border border-green-500/20 text-green-400"
        />
      </div>

      {/* Search bar */}
      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search businesses or categories..."
          className="w-full pl-11 pr-4 py-3.5 bg-[#111111] border border-[#1a1a1a] rounded-2xl text-white text-sm placeholder-zinc-600 focus:outline-none focus:border-blue-600/50 transition-colors"
        />
        {searchQuery && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-[#111111] border border-[#1a1a1a] rounded-xl overflow-hidden shadow-xl z-10">
            {filteredBusinesses.length === 0 ? (
              <div className="px-4 py-3 text-zinc-500 text-sm">No results found</div>
            ) : (
              filteredBusinesses.slice(0, 4).map((b) => (
                <Link
                  key={b.id}
                  href={`/businesses/${b.id}`}
                  className="flex items-center justify-between px-4 py-3 hover:bg-white/5 transition-colors border-b border-[#1a1a1a] last:border-0"
                >
                  <div>
                    <div className="text-white text-sm font-medium">{b.name}</div>
                    <div className="text-zinc-500 text-xs">
                      {b.category} · {b.city}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <StarRating rating={b.avg_rating} size="sm" />
                    <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
                  </div>
                </Link>
              ))
            )}
          </div>
        )}
      </div>

      {/* Main content */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Activity Feed */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-semibold text-lg">Recent Activity</h2>
            <Link
              href="/businesses"
              className="text-blue-400 text-sm hover:text-blue-300 flex items-center gap-1 transition-colors"
            >
              View all <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-3">
            {mockActivityFeed.map((item) => (
              <div
                key={item.id}
                className="bg-[#111111] border border-[#1a1a1a] rounded-xl p-4 hover:border-[#2a2a2a] transition-colors"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2">
                    <SourceBadgeSmall source={item.source} />
                    <Link
                      href={`/businesses/${item.business_id}`}
                      className="text-white text-sm font-medium hover:text-blue-400 transition-colors"
                    >
                      {item.business}
                    </Link>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <SentimentBadge sentiment={item.sentiment} size="sm" />
                    <span className="text-zinc-600 text-xs">{item.time}</span>
                  </div>
                </div>
                <p className="text-zinc-400 text-sm leading-relaxed line-clamp-2">
                  {item.text}
                </p>
                <div className="flex items-center gap-3 mt-2">
                  <StarRating rating={item.rating} size="sm" />
                  <span className="text-zinc-600 text-xs">by {item.author}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Top Businesses */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-white font-semibold text-lg">Top Rated</h2>
              <Link
                href="/businesses"
                className="text-blue-400 text-sm hover:text-blue-300 flex items-center gap-1 transition-colors"
              >
                All <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="space-y-2">
              {[...mockBusinesses]
                .sort((a, b) => b.avg_rating - a.avg_rating)
                .slice(0, 4)
                .map((b, i) => (
                  <Link
                    key={b.id}
                    href={`/businesses/${b.id}`}
                    className="flex items-center gap-3 p-3 rounded-xl bg-[#111111] border border-[#1a1a1a] hover:border-[#2a2a2a] transition-colors"
                  >
                    <span className="text-zinc-600 text-xs font-bold w-4">
                      {i + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="text-white text-sm font-medium truncate">
                        {b.name}
                      </div>
                      <div className="text-zinc-500 text-xs">{b.category}</div>
                    </div>
                    <StarRating rating={b.avg_rating} size="sm" showNumber={false} />
                    <span className="text-zinc-300 text-sm font-semibold">
                      {b.avg_rating}
                    </span>
                  </Link>
                ))}
            </div>
          </div>

          {/* AI Insights CTA */}
          <div className="bg-gradient-to-br from-blue-600/10 to-blue-600/5 border border-blue-600/20 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-blue-400" />
              <span className="text-blue-400 text-xs font-semibold uppercase tracking-wider">
                AI Insights
              </span>
            </div>
            <h3 className="text-white font-semibold text-base mb-2">
              Get AI-powered analysis
            </h3>
            <p className="text-zinc-400 text-sm mb-4 leading-relaxed">
              Generate competitive intelligence, sentiment analysis, and recommended actions for any tracked business.
            </p>
            <Link
              href="/businesses"
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-500 transition-colors"
            >
              Explore Businesses
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Sentiment overview */}
          <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-5">
            <h3 className="text-white font-semibold text-sm mb-4">
              Sentiment Overview
            </h3>
            <div className="space-y-3">
              {[
                { label: "Positive", pct: 68, color: "bg-green-500" },
                { label: "Neutral", pct: 20, color: "bg-yellow-500" },
                { label: "Negative", pct: 12, color: "bg-red-500" },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-zinc-400">{item.label}</span>
                    <span className="text-zinc-300 font-medium">{item.pct}%</span>
                  </div>
                  <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${item.color} rounded-full`}
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
