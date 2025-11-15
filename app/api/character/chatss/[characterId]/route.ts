import { prisma } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
const genAi = new GoogleGenerativeAI("AIzaSyARWSLJFoX7W5akxzZlE5j36YZJcUgyjOc");
const ai = genAi.getGenerativeModel({ model: "gemini-2.0-flash" });
export const POST = async (req: NextRequest) => {};
