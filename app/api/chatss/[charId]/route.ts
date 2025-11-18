import { prisma } from "@/lib/db";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI("AIzaSyARWSLJFoX7W5akxzZlE5j36YZJcUgyjOc");
const ai = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

export async function POST(
  req: Request,
  context: { params: Promise<{ charId: string }> }
) {
  try {
    const { charId } = await context.params;
    const { chat } = await req.json();

    console.log("character id :", charId);

    const character = await prisma.character.findUnique({
      where: { id: charId },
    });

    if (!character)
      return NextResponse.json(
        { error: "Character not found" },
        { status: 404 }
      );

    const prompt = [
      {
        role: "user",
        parts: [{ text: `System instruction:\n${character.systemPrompt}` }],
      },

      {
        role: "user",
        parts: [{ text: chat }],
      },
    ];

    const result = await ai.generateContent({
      contents: prompt,
    });

    const reply = result.response.text();
    await prisma.chat.createMany({
      data: [
        { role: "user", content: chat, charId },
        { role: "assistant", content: reply, charId },
      ],
    });
    return NextResponse.json({ reply });
  } catch (err) {
    console.log(err);
    return NextResponse.json({ error: "server error " }, { status: 500 });
  }
}
