import { NextResponse } from "next/server";
import { buildPrompt } from "@/lib/prompt";
import { callOllama } from "@/lib/ollama";
import { safeParseJSON } from "@/lib/parser";

export async function POST(req: Request) {
  try {
    const { transcript } = await req.json();

    const prompt = buildPrompt(transcript);
    const rawResponse = await callOllama(prompt);
    const parsed = safeParseJSON(rawResponse);

    return NextResponse.json(parsed);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Analysis failed" },
      { status: 500 }
    );
  }
}