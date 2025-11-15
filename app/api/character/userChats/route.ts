import { prisma } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (req: NextRequest) => {
  const body = await req.json();

  const { role, content } = body;

  const createdChat = await prisma.chat.create({
    data: {
      role,
      content,
    },
  });

  return NextResponse.json(createdChat);
};
