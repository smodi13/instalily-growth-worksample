import { NextResponse } from "next/server";

const systemPrompt = `You are a careful Growth and Business Analyst reviewing an industrial distribution account. Be specific and practical. Avoid hype. Focus on workflow pain, measurable pilot scope, data readiness, success metrics, risk, and expansion path.`;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const accountFacts = String(body.accountFacts || "").slice(0, 4000);

    if (!accountFacts.trim()) {
      return NextResponse.json({ error: "Please enter account facts before running the analysis." }, { status: 400 });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "Missing OPENAI_API_KEY on the server." }, { status: 500 });
    }

    const model = process.env.OPENAI_MODEL || "gpt-4.1-mini";

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model,
        input: [
          { role: "system", content: systemPrompt },
          { role: "user", content: `Review these account facts and return a concise growth analysis with five sections: 1) best first use case, 2) why it fits, 3) data needed, 4) pilot success metrics, 5) risks and next steps. Account facts:

${accountFacts}` }
        ]
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      return NextResponse.json({ error: `OpenAI request failed: ${errorText}` }, { status: response.status });
    }

    const data = await response.json();
    const text = data.output_text || extractText(data) || "No text returned.";
    return NextResponse.json({ text });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

function extractText(data: any): string {
  try {
    const blocks = data.output || [];
    return blocks
      .flatMap((item: any) => item.content || [])
      .map((part: any) => part.text || "")
      .filter(Boolean)
      .join("\n");
  } catch {
    return "";
  }
}
