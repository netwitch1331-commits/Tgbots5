import { NextRequest, NextResponse } from "next/server";
import { getBotById, updateBot, deleteBotById, getCategoryById } from "@/lib/store";

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin2026";
const ADMIN_TOKEN = `admin-token-${ADMIN_PASSWORD}`;

function checkAuth(req: NextRequest): boolean {
  const auth = req.headers.get("authorization");
  if (!auth || !auth.startsWith("Bearer ")) return false;
  return auth.slice(7) === ADMIN_TOKEN;
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!checkAuth(req)) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const botId = parseInt(id);
  if (isNaN(botId)) {
    return NextResponse.json({ message: "Invalid bot id" }, { status: 400 });
  }

  const existing = getBotById(botId);
  if (!existing) {
    return NextResponse.json({ message: "Bot not found" }, { status: 404 });
  }

  const data = await req.json().catch(() => null);
  if (!data) {
    return NextResponse.json({ message: "Invalid body" }, { status: 400 });
  }

  const cat = getCategoryById(data.categoryId);
  if (!cat) {
    return NextResponse.json({ message: "Category not found" }, { status: 400 });
  }

  const updated = updateBot(botId, {
    username: data.username,
    name: data.name,
    description: data.description || "",
    category: cat.name,
    categoryId: data.categoryId,
    rating: data.rating || 0,
    reviewCount: data.reviewCount || 0,
    isVerified: data.isVerified || false,
    isPremium: data.isPremium || false,
    tags: data.tags || [],
    monthlyUsers: data.monthlyUsers || 0,
    iconEmoji: data.iconEmoji || "🤖",
    telegramUrl: data.telegramUrl || `https://t.me/${data.username}`,
  });

  return NextResponse.json(updated);
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!checkAuth(req)) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const botId = parseInt(id);
  if (isNaN(botId)) {
    return NextResponse.json({ message: "Invalid bot id" }, { status: 400 });
  }

  const existing = getBotById(botId);
  if (!existing) {
    return NextResponse.json({ message: "Bot not found" }, { status: 404 });
  }

  deleteBotById(botId);

  return NextResponse.json({ success: true, message: "Bot deleted successfully" });
}
