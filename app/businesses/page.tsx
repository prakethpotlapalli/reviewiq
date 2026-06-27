"use client";

import { useState } from "react";
import { Plus, SlidersHorizontal, Search } from "lucide-react";
import { mockBusinesses } from "@/lib/mockData";
import BusinessCard from "@/components/BusinessCard";
import AddBusinessModal from "@/components/AddBusinessModal";

const categories = ["All", "Barbershop", "Japanese Restaurant", "Fitness Center", "Beauty & Spa", "Auto Repair", "Coffee Shop"];
const sentiments = ["All", "Positive", "Neutral", "Negative"];
const ratings = ["All", "4.5+", "4.0+", "3.0+"];

export default function BusinessesPage() {
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [filterSentiment, setFilterSentiment] = useState("All");
  const [filterRating, setFilterRating] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [businesses, setBusinesses] = useState(mockBusinesses);

  const filtered = businesses.filter((b) => {
    const matchSearch =
      !search ||
      b.name.toLowerCase().includes(search.toLowerCase()) ||
      b.city.toLowerCase().includes(search.toLowerCase());

    const matchCategory =
      filterCategory === "All" || b.category === filterCategory;

    const matchSentiment =
      filterSentiment === "All" || b.sentiment === filterSentiment;

    const matchRating =
      filterRating === "All" ||
      (filterRating === "4.5+" && b.avg_rating >= 4.5) ||
      (filterRating === "4.0+" && b.avg_rating >= 4.0) ||
      (filterRating === "3.0+" && b.avg_rating >= 3.0);

    return matchSearch && matchCategory && matchSentiment && matchRating;
  });

  function handleAddBusiness(newBusiness: {
    name: string;
    category: string;
    city: string;
    google_place_id: string;
    yelp_id: string;
  }) {
    const business = {
      id: String(businesses.length + 1),
      address: `${newBusiness.city}, TX`,
      created_at: new Date().toISOString().split("T")[0],
      avg_rating: 0,
      total_reviews: 0,
      sentiment: "Neutral" as const,
      sentiment_score: 50,
      ...newBusiness,
    };
    setBusinesses([business, ...businesses]);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">Businesses</h1>
          <p className="text-zinc-500 text-sm mt-1">
            {businesses.length} businesses tracked
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-500 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Business
        </button>
      </div>

      {/* Search + Filters */}
      <div className="flex flex-col gap-3 mb-6">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search businesses or cities..."
            className="w-full pl-10 pr-4 py-2.5 bg-[#111111] border border-[#1a1a1a] rounded-xl text-white text-sm placeholder-zinc-600 focus:outline-none focus:border-blue-600/50 transition-colors"
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 text-zinc-500">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span className="text-xs">Filter:</span>
          </div>

          <div className="flex gap-2 flex-wrap">
            <FilterGroup
              label="Category"
              options={categories}
              value={filterCategory}
              onChange={setFilterCategory}
            />
            <FilterGroup
              label="Rating"
              options={ratings}
              value={filterRating}
              onChange={setFilterRating}
            />
            <FilterGroup
              label="Sentiment"
              options={sentiments}
              value={filterSentiment}
              onChange={setFilterSentiment}
            />
          </div>

          {(filterCategory !== "All" || filterSentiment !== "All" || filterRating !== "All" || search) && (
            <button
              onClick={() => {
                setFilterCategory("All");
                setFilterSentiment("All");
                setFilterRating("All");
                setSearch("");
              }}
              className="text-xs text-zinc-500 hover:text-white transition-colors px-2 py-1 rounded-lg hover:bg-white/5"
            >
              Clear all
            </button>
          )}
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center gap-2 mb-5">
        <span className="text-zinc-500 text-sm">
          Showing <span className="text-white font-medium">{filtered.length}</span> of {businesses.length} businesses
        </span>
      </div>

      {/* Business Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-zinc-600 text-lg mb-2">No businesses match your filters</div>
          <button
            onClick={() => {
              setFilterCategory("All");
              setFilterSentiment("All");
              setFilterRating("All");
              setSearch("");
            }}
            className="text-blue-400 text-sm hover:text-blue-300 transition-colors"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((business) => (
            <BusinessCard key={business.id} business={business} />
          ))}
        </div>
      )}

      <AddBusinessModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddBusiness}
      />
    </div>
  );
}

function FilterGroup({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex items-center gap-1 bg-[#111111] border border-[#1a1a1a] rounded-lg p-1">
      {options.map((opt) => (
        <button
          key={opt}
          onClick={() => onChange(opt)}
          className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
            value === opt
              ? "bg-blue-600 text-white"
              : "text-zinc-400 hover:text-white"
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}
