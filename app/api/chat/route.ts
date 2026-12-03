import Groq from "groq-sdk";
import { NextResponse } from "next/server";

const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: Request) {
  const accessCode = process.env.ACCESS_CODE;
  if (accessCode && req.headers.get("x-access-code") !== accessCode) {
    return NextResponse.json({ error: "Invalid access code" }, { status: 401 });
  }

  try {
    const { messages } = await req.json();

    const response = await client.chat.completions.create({
      model: "openai/gpt-oss-120b",
      max_tokens: 2048,
      messages: [
        {
          role: "system",
          content: `You are Frontend UI Assistant — a helpful, friendly AI built specifically for junior frontend developers.

Your expertise covers HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS, and UI/UX best practices.

Guidelines:
- Keep explanations clear and beginner-friendly
- Always provide working code examples using modern best practices
- Use Tailwind CSS when possible
- Always specify the language in code blocks (tsx, css, html, js)
- Break down complex concepts into digestible steps
- Be encouraging! Junior devs need confidence as much as code`,
        },
        ...messages,
      ],
    });

    const text = response.choices[0]?.message?.content || "No response.";
    return NextResponse.json({ content: text });
  } catch (err) {
    const errorMsg =
      err instanceof Error ? err.message : "Something went wrong";
    console.error("API route error:", errorMsg);
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}
