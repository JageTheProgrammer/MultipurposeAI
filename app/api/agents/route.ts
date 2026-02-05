import { NextResponse } from "next/server";
import { groq } from "@/lib/groq";


export async function agentLoop(task: string) {
  let context = task;

  for (let i = 0; i < 5; i++) {
    const res = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: context }],
    });

    context = "Improve this: " + res.choices[0].message.content;
  }

  return context;
}

export async function POST(req: Request) {
  const { task } = await req.json();

  const res = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      { role: "system", content: "You are an autonomous AI agent." },
      { role: "user", content: `Task: ${task}` },
    ],
  });

  return NextResponse.json({ result: res.choices[0].message.content });
}
