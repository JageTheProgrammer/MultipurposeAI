// app/api/document/qa/route.ts
import { NextResponse } from "next/server";
import { groq } from "@/lib/groq";

export async function POST(req: Request) {
  try {
    const { text, question } = await req.json();

    if (!text || !question) {
      return NextResponse.json(
        { error: "Both text and question are required" },
        { status: 400 }
      );
    }

    const res = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        { 
          role: "system", 
          content: "You are a document analysis assistant. Answer questions based only on the provided document text. If the answer cannot be found in the document, say 'I cannot find this information in the provided document.'" 
        },
        { 
          role: "user", 
          content: `Document Text: ${text}\n\nQuestion: ${question}\n\nAnswer based on the document above:` 
        },
      ],
      temperature: 0.3,
      max_tokens: 500,
    });

    return NextResponse.json({ 
      answer: res.choices[0].message.content,
      model: "llama-3.3-70b-versatile"
    });

  } catch (error: any) {
    console.error("Document QA error:", error);
    return NextResponse.json(
      { error: "Failed to analyze document" },
      { status: 500 }
    );
  }
}