import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

type AnalyzeRequest = {
  prompt?: string;
};

function fallbackResponse(prompt: string) {
  return [
    "Growth readout:",
    "The strongest first surface is RFQ quote preparation because it is frequent, measurable, and close to revenue.",
    "",
    "Recommended next step:",
    "Run a narrow pilot around one queue, one branch, and one product family. Track quote turnaround, win rate, rep time saved, backlog over 24 hours, and price acceptance.",
    "",
    "Risk to flag early:",
    "Do not expand scope until the required catalog, pricing, customer history, and order data sources are confirmed."
  ].join("\n");
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as AnalyzeRequest;
    const prompt = body.prompt || "";

    if (!prompt.trim()) {
      return NextResponse.json(
        { result: "Enter a customer situation or pilot question first." },
        { status: 200 }
      );
    }

    const apiKey = process.env.NVIDIA_API_KEY;
    const model = process.env.NVIDIA_MODEL || "z-ai/glm-5.2";

    if (!apiKey) {
      return NextResponse.json(
        { result: fallbackResponse(prompt) },
        { status: 200 }
      );
    }

    const response = await fetch("https://integrate.api.nvidia.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model,
        messages: [
          {
            role: "system",
            content:
              "You are a professional Growth and Business Analyst at InstaLILY. Give concise, practical, client-ready analysis. Avoid hype, buzzwords, and em dashes. Focus on use case scope, pilot success metrics, customer workflow, risk, and next action."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.3,
        max_tokens: 500
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      return NextResponse.json(
        {
          result:
            fallbackResponse(prompt) +
            "\n\nAPI note: NVIDIA returned an error, so this fallback response is shown. Check the Vercel environment variables and model name."
        },
        { status: 200 }
      );
    }

    const data = await response.json();
    const result =
      data?.choices?.[0]?.message?.content ||
      data?.choices?.[0]?.text ||
      fallbackResponse(prompt);

    return NextResponse.json({ result }, { status: 200 });
  } catch {
    return NextResponse.json(
      {
        result:
          "The analysis module could not complete the request. Check the API key, model name, and Vercel environment variables."
      },
      { status: 200 }
    );
  }
}
