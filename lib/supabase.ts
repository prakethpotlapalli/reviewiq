import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

export type Business = {
  id: string;
  name: string;
  category: string;
  city: string;
  address: string;
  google_place_id?: string;
  yelp_id?: string;
  created_at: string;
};

export type Review = {
  id: string;
  business_id: string;
  source: "google" | "yelp";
  rating: number;
  text: string;
  author: string;
  review_date: string;
  sentiment: "Positive" | "Neutral" | "Negative";
  created_at: string;
};

export type Insight = {
  id: string;
  business_id: string;
  summary: string;
  top_complaints: string[];
  top_praise: string[];
  gaps: string[];
  actions: string[];
  generated_at: string;
};
