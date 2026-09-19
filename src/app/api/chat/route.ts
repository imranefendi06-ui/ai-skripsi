import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: NextRequest) {
  try {
    const { message, history } = await req.json();

    // KITA TES DENGAN MODEL LAMA (gemini-pro v1.0)
    // Jika ini masih 404, maka API KEY Anda benar-benar tidak terhubung ke API Gemini
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const mappedHistory = history.map((h: any) => ({
      role: h.role === "user" ? "user" : "model",
      parts: [{ text: h.message }],
    }));

    const firstUserIndex = mappedHistory.findIndex((h: any) => h.role === "user");
    const chatHistory = firstUserIndex === -1 ? [] : mappedHistory.slice(firstUserIndex);

    const chat = model.startChat({
      history: chatHistory,
    });

    const result = await chat.sendMessage(message);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ reply: text });
  } catch (error: any) {
    console.error("Gemini Final Test Error:", error);
    return NextResponse.json(
      { error: error.message || "Gagal menghubungi AI" },
      { status: 500 }
    );
  }
}