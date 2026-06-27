export type InsightResponse = {
  summary: string;
  top_complaints: string[];
  top_praise: string[];
  competitor_gaps: string[];
  recommended_actions: string[];
};

export async function generateInsights(
  businessName: string,
  reviews: { rating: number; text: string; source: string; sentiment: string }[]
): Promise<InsightResponse> {
  const response = await fetch("/api/insights", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ businessName, reviews }),
  });

  if (!response.ok) {
    throw new Error("Failed to generate insights");
  }

  return response.json();
}
