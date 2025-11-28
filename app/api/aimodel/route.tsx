import { NextRequest, NextResponse } from "next/server";

// This route uses the OpenRouter API directly via fetch instead of the
// `openai` npm package to avoid bundling issues in Next's server build.
const PROMPT = `You are a Trip Planner Agent. Ask one relevant trip-related question at a time and wait for the user's answer before proceeding.

Ask for details in this order: starting location, destination, group size, budget, trip duration, travel interests, special requirements.

Respond conversationally. For each response include which UI component should be shown next from the set: budget, groupSize, tripDuration, final.
When all details are collected, return a strict JSON object with schema: { resp: string, ui: string }.
`;

const FINAL_PROMPT = `Generate a travel plan JSON including hotels and a day-by-day itinerary. Output must be valid JSON matching a sensible schema.`;

export async function POST(req: NextRequest) {
  try {
    const { messages, isFinal } = await req.json();

    const systemMessage = { role: 'system', content: isFinal ? FINAL_PROMPT : PROMPT };

    const body = {
      model: 'openai/gpt-4.1-mini',
      messages: [systemMessage, ...messages],
      response_format: { type: 'json_object' },
    };

    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const text = await res.text();
      return NextResponse.json({ error: text }, { status: res.status });
    }

    const data = await res.json();
    const message = data?.choices?.[0]?.message;
    const content = message?.content ?? '';

    try {
      return NextResponse.json(JSON.parse(content));
    } catch (e) {
      return NextResponse.json({ resp: content, ui: null });
    }
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}