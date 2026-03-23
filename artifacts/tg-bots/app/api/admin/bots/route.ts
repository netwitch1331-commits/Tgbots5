import { NextRequest, NextResponse } from "next/server";
import { createBot, getCategoryById } from "@/lib/store";

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin2026";
const ADMIN_TOKEN = `admin-token-${ADMIN_PASSWORD}`;

function checkAuth(req: NextRequest): boolean {
  const auth = req.headers.get("authorization");
  if (!auth || !auth.startsWith("Bearer ")) return false;
  return auth.slice(7) === ADMIN_TOKEN;
}

export async function POST(req: NextRequest) {
  if (!checkAuth(req)) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const data = await req.json().catch(() => null);
  if (!data || !data.name || !data.username) {
    return NextResponse.json({ message: "Validation error" }, { status: 400 });
  }

  const cat = getCategoryById(data.categoryId);
  if (!cat) {
    return NextResponse.json({ message: "Category not found" }, { status: 400 });
  }

  const bot = createBot({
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

  return NextResponse.json(bot, { status: 201 });
}
