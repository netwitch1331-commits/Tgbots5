import { NextRequest, NextResponse } from "next/server";
import { getBotById } from "@/lib/store";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const botId = parseInt(id);
  if (isNaN(botId)) {
    return NextResponse.json({ message: "Invalid bot id" }, { status: 400 });
  }

  const bot = getBotById(botId);
  if (!bot) {
    return NextResponse.json({ message: "Bot not found" }, { status: 404 });
  }

  return NextResponse.json(bot);
}
