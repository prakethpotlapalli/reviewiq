"use client";

import { useState } from "react";
import { X, Building2, MapPin, Hash } from "lucide-react";

type AddBusinessModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (business: {
    name: string;
    category: string;
    city: string;
    google_place_id: string;
    yelp_id: string;
  }) => void;
};

const categories = [
  "Barbershop",
  "Restaurant",
  "Japanese Restaurant",
  "Coffee Shop",
  "Fitness Center",
  "Beauty & Spa",
  "Auto Repair",
  "Retail",
  "Bakery",
  "Bar & Nightlife",
];

export default function AddBusinessModal({
  isOpen,
  onClose,
  onAdd,
}: AddBusinessModalProps) {
  const [form, setForm] = useState({
    name: "",
    category: "",
    city: "",
    google_place_id: "",
    yelp_id: "",
  });

  if (!isOpen) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.category || !form.city) return;
    onAdd(form);
    setForm({ name: "", category: "", city: "", google_place_id: "", yelp_id: "" });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-md bg-[#111111] border border-[#1a1a1a] rounded-2xl shadow-2xl">
        <div className="flex items-center justify-between p-6 border-b border-[#1a1a1a]">
          <div>
            <h2 className="text-white font-semibold text-lg">Add Business</h2>
            <p className="text-zinc-500 text-sm mt-0.5">
              Start tracking reviews for a new business
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-500 hover:text-white hover:bg-white/5 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-zinc-400 text-xs font-medium mb-1.5">
              Business Name *
            </label>
            <div className="relative">
              <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. The Barber Lounge"
                className="w-full pl-9 pr-4 py-2.5 bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl text-white text-sm placeholder-zinc-600 focus:outline-none focus:border-blue-600/60 transition-colors"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-zinc-400 text-xs font-medium mb-1.5">
              Category *
            </label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl text-white text-sm focus:outline-none focus:border-blue-600/60 transition-colors appearance-none"
              required
            >
              <option value="" disabled>Select a category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-zinc-400 text-xs font-medium mb-1.5">
              City *
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input
                type="text"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                placeholder="e.g. Austin"
                className="w-full pl-9 pr-4 py-2.5 bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl text-white text-sm placeholder-zinc-600 focus:outline-none focus:border-blue-600/60 transition-colors"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-zinc-400 text-xs font-medium mb-1.5">
                Google Place ID
              </label>
              <div className="relative">
                <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-500" />
                <input
                  type="text"
                  value={form.google_place_id}
                  onChange={(e) =>
                    setForm({ ...form, google_place_id: e.target.value })
                  }
                  placeholder="ChIJ..."
                  className="w-full pl-8 pr-3 py-2.5 bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl text-white text-sm placeholder-zinc-600 focus:outline-none focus:border-blue-600/60 transition-colors"
                />
              </div>
            </div>
            <div>
              <label className="block text-zinc-400 text-xs font-medium mb-1.5">
                Yelp ID
              </label>
              <div className="relative">
                <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-500" />
                <input
                  type="text"
                  value={form.yelp_id}
                  onChange={(e) => setForm({ ...form, yelp_id: e.target.value })}
                  placeholder="business-name-city"
                  className="w-full pl-8 pr-3 py-2.5 bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl text-white text-sm placeholder-zinc-600 focus:outline-none focus:border-blue-600/60 transition-colors"
                />
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl border border-[#2a2a2a] text-zinc-400 text-sm font-medium hover:text-white hover:border-zinc-600 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-500 transition-colors"
            >
              Add Business
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
