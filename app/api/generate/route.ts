import { NextRequest, NextResponse } from "next/server";

let openaiClient: import("openai").default | null = null;

async function getClient() {
  if (!openaiClient) {
    const OpenAI = (await import("openai")).default;
    openaiClient = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: "https://api.deepseek.com/v1",
    });
  }
  return openaiClient;
}

const SYSTEM_PROMPT = `You are an expert productivity coach for remote workers. Based on the productivity data provided, generate a comprehensive weekly analysis and recommendations including:
1) Overall productivity score for the week with trend comparison to prior weeks (if data available)
2) Burnout risk assessment: warning signs detected from the data (overworking, declining output, irregular hours)
3) Work pattern analysis: best focus hours, meeting load, task completion rates, and energy level trends
4) Personalized recommendations for the coming week: specific actions to improve output and well-being
5) Time blocking suggestions based on historical productivity data
6) Tools and techniques recommendations to address specific challenges mentioned
7) A motivational note acknowledging wins from the data
Format as a structured weekly productivity report. Reference specific data points provided.`;

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();
    if (!prompt) return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    const client = await getClient();
    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    });
    const text = completion.choices[0]?.message?.content || "No response generated.";
    return NextResponse.json({ text });
  } catch (err: unknown) {
    console.error("API error:", err);
    return NextResponse.json({ error: "Generation failed. Please try again." }, { status: 500 });
  }
}
