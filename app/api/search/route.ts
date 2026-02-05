import { NextResponse } from "next/server";
import { groq } from "@/lib/groq";

interface SearchRequestBody {
  query: string;
}

interface SearchResponseBody {
  result?: string;
  error?: string;
}

export async function POST(req: Request) {
  try {
    const body: SearchRequestBody = await req.json();

    if (!body.query || body.query.trim() === "") {
      return NextResponse.json({ error: "Query cannot be empty" } as SearchResponseBody, { status: 400 });
    }

    const messages: Array<{ role: "system" | "user"; content: string; name?: string }> = [
      {
        role: "system",
        content: `
You are a safe, enterprise-style AI assistant.
Rules:
- Answer concisely and factually like a Google search snippet.
- Avoid speculation, illegal, adult, or sensitive content.
- If the requested account doesn't exist or data isn't public, say: "Data not available."
- Format numeric values with commas if large numbers.
        `,
      },
      {
        role: "user",
        content: `Search publicly available info for: ${body.query}`,
      },
    ];

    const res = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages,
      temperature: 0.3,
    });

    const result = res.choices?.[0]?.message?.content || "No results found.";

    return NextResponse.json({ result } as SearchResponseBody);
  } catch (err: any) {
    console.error("Search error:", err);
    return NextResponse.json({ error: err.message || "Failed to perform search" } as SearchResponseBody, { status: 500 });
  }
}
