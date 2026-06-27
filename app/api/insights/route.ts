import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { businessName, reviews } = await req.json();

    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        { error: "ANTHROPIC_API_KEY is not configured" },
        { status: 500 }
      );
    }

    const reviewText = reviews
      .map(
        (r: { rating: number; text: string; source: string; sentiment: string }, i: number) =>
          `Review ${i + 1} (${r.source}, ${r.rating}/5, ${r.sentiment}):\n${r.text}`
      )
      .join("\n\n");

    const message = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1024,
      messages: [
        {
          role: "user",
          content: `You are a business intelligence analyst. Analyze these customer reviews for "${businessName}" and return a JSON object with exactly this structure:

{
  "summary": "2-3 sentence overall summary of customer sentiment and business performance",
  "top_complaints": ["complaint 1", "complaint 2", "complaint 3"],
  "top_praise": ["praise 1", "praise 2", "praise 3"],
  "competitor_gaps": ["gap 1", "gap 2", "gap 3"],
  "recommended_actions": ["action 1", "action 2", "action 3"]
}

Rules:
- Return ONLY the JSON object, no markdown, no explanation
- Each array must have 3 items
- Be specific and actionable
- competitor_gaps should identify opportunities vs. typical competitors in this space

Reviews to analyze:
${reviewText}`,
        },
      ],
    });

    const content = message.content[0];
    if (content.type !== "text") {
      throw new Error("Unexpected response type from Claude");
    }

    const insights = JSON.parse(content.text);
    return NextResponse.json(insights);
  } catch (error) {
    console.error("Insights API error:", error);
    return NextResponse.json(
      { error: "Failed to generate insights" },
      { status: 500 }
    );
  }
}
