"use client";

import { useState } from "react";
import {
  Database,
  Bell,
  Tag,
  Eye,
  EyeOff,
  Plus,
  X,
  CheckCircle2,
  Save,
} from "lucide-react";

const defaultCategories = [
  "Barbershop",
  "Restaurant",
  "Coffee Shop",
  "Fitness Center",
  "Beauty & Spa",
  "Auto Repair",
];

export default function SettingsPage() {
  const [supabaseUrl, setSupabaseUrl] = useState(
    process.env.NEXT_PUBLIC_SUPABASE_URL || ""
  );
  const [supabaseKey, setSupabaseKey] = useState(
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
  );
  const [showKey, setShowKey] = useState(false);
  const [categories, setCategories] = useState(defaultCategories);
  const [newCategory, setNewCategory] = useState("");
  const [notifications, setNotifications] = useState({
    newReviews: true,
    sentimentDrops: true,
    weeklyDigest: false,
    negativeReviews: true,
  });
  const [saved, setSaved] = useState(false);

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  function addCategory() {
    if (newCategory.trim() && !categories.includes(newCategory.trim())) {
      setCategories([...categories, newCategory.trim()]);
      setNewCategory("");
    }
  }

  function removeCategory(cat: string) {
    setCategories(categories.filter((c) => c !== cat));
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">Settings</h1>
        <p className="text-zinc-500 text-sm mt-1">
          Configure your ReviewIQ workspace
        </p>
      </div>

      <div className="space-y-6">
        {/* Supabase Config */}
        <section className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center">
              <Database className="w-4 h-4 text-green-400" />
            </div>
            <div>
              <h2 className="text-white font-semibold text-base">
                Supabase Connection
              </h2>
              <p className="text-zinc-500 text-xs">
                Connect your database to persist reviews and insights
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-zinc-400 text-xs font-medium mb-1.5">
                Project URL
              </label>
              <input
                type="url"
                value={supabaseUrl}
                onChange={(e) => setSupabaseUrl(e.target.value)}
                placeholder="https://xyzcompany.supabase.co"
                className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl text-white text-sm placeholder-zinc-600 focus:outline-none focus:border-blue-600/60 transition-colors font-mono"
              />
            </div>

            <div>
              <label className="block text-zinc-400 text-xs font-medium mb-1.5">
                Anon Key
              </label>
              <div className="relative">
                <input
                  type={showKey ? "text" : "password"}
                  value={supabaseKey}
                  onChange={(e) => setSupabaseKey(e.target.value)}
                  placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI..."
                  className="w-full px-4 pr-10 py-2.5 bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl text-white text-sm placeholder-zinc-600 focus:outline-none focus:border-blue-600/60 transition-colors font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowKey(!showKey)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition-colors"
                >
                  {showKey ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="bg-zinc-900/50 rounded-xl p-4 border border-[#1a1a1a]">
              <p className="text-zinc-500 text-xs leading-relaxed">
                Add these values to your{" "}
                <code className="text-zinc-300 bg-[#1a1a1a] px-1 py-0.5 rounded text-[11px]">
                  .env.local
                </code>{" "}
                file as{" "}
                <code className="text-zinc-300 bg-[#1a1a1a] px-1 py-0.5 rounded text-[11px]">
                  NEXT_PUBLIC_SUPABASE_URL
                </code>{" "}
                and{" "}
                <code className="text-zinc-300 bg-[#1a1a1a] px-1 py-0.5 rounded text-[11px]">
                  NEXT_PUBLIC_SUPABASE_ANON_KEY
                </code>
                .
              </p>
            </div>
          </div>
        </section>

        {/* Notification Preferences */}
        <section className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
              <Bell className="w-4 h-4 text-blue-400" />
            </div>
            <div>
              <h2 className="text-white font-semibold text-base">
                Notification Preferences
              </h2>
              <p className="text-zinc-500 text-xs">
                Control when you get alerted
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {(
              [
                {
                  key: "newReviews",
                  label: "New Reviews",
                  desc: "Alert when new reviews are pulled in",
                },
                {
                  key: "sentimentDrops",
                  label: "Sentiment Drops",
                  desc: "Alert when sentiment score drops significantly",
                },
                {
                  key: "weeklyDigest",
                  label: "Weekly Digest",
                  desc: "Summary email every Monday morning",
                },
                {
                  key: "negativeReviews",
                  label: "Negative Reviews",
                  desc: "Instant alert for 1-2 star reviews",
                },
              ] as const
            ).map((pref) => (
              <div key={pref.key} className="flex items-center justify-between">
                <div>
                  <div className="text-white text-sm font-medium">{pref.label}</div>
                  <div className="text-zinc-500 text-xs mt-0.5">{pref.desc}</div>
                </div>
                <button
                  onClick={() =>
                    setNotifications({
                      ...notifications,
                      [pref.key]: !notifications[pref.key],
                    })
                  }
                  className={`relative w-10 h-5.5 rounded-full transition-colors ${
                    notifications[pref.key] ? "bg-blue-600" : "bg-zinc-700"
                  }`}
                  style={{ height: "22px", width: "40px" }}
                >
                  <span
                    className={`absolute top-0.5 w-4.5 h-4.5 bg-white rounded-full shadow transition-transform ${
                      notifications[pref.key] ? "translate-x-5" : "translate-x-0.5"
                    }`}
                    style={{ width: "18px", height: "18px" }}
                  />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Category Management */}
        <section className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
              <Tag className="w-4 h-4 text-purple-400" />
            </div>
            <div>
              <h2 className="text-white font-semibold text-base">
                Category Management
              </h2>
              <p className="text-zinc-500 text-xs">
                Manage tracked business niches
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {categories.map((cat) => (
              <span
                key={cat}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1a1a1a] border border-[#2a2a2a] text-zinc-300 text-xs font-medium"
              >
                {cat}
                <button
                  onClick={() => removeCategory(cat)}
                  className="text-zinc-600 hover:text-red-400 transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addCategory()}
              placeholder="Add new category..."
              className="flex-1 px-4 py-2.5 bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl text-white text-sm placeholder-zinc-600 focus:outline-none focus:border-blue-600/60 transition-colors"
            />
            <button
              onClick={addCategory}
              className="px-4 py-2.5 rounded-xl bg-blue-600/10 border border-blue-600/20 text-blue-400 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* Save button */}
        <div className="flex justify-end">
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-500 transition-colors"
          >
            {saved ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                Saved!
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                Save Settings
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
