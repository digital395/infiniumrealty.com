import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const { message } = await req.json();
  // call your chatbot / LLM here
  return NextResponse.json({ reply: `You said: ${message}` });
}
