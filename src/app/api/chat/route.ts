import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

console.log("API KEY =", process.env.GEMINI_API_KEY);
export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json();

    const result = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: message,
    });

    return NextResponse.json({
      reply: result.text,
    });
 } catch (error) {
  console.error("Gemini Error:", error);

  return NextResponse.json(
    {
      error: String(error),
    },
    {
      status: 500,
    }
  );
}
}