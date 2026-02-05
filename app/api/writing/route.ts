import { NextResponse } from "next/server";
import { groq } from "@/lib/groq";

export async function POST(req: Request) {
  const { topic } = await req.json();

  const res = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      { role: "system", content: "You are an AI writing assistant." },
      { role: "user", content: `Write a blog about: ${topic}` },
    ],
  });

  return NextResponse.json({ text: res.choices[0].message.content });
}
