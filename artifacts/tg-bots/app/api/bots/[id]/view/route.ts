import { NextRequest, NextResponse } from "next/server";
import { createHash } from "crypto";
import { getBotById, addView, hasRecentView } from "@/lib/store";

function hashIp(ip: string): string {
  const salt = process.env.IP_SALT || "tgbots_salt_2026";
  return createHash("sha256").update(ip + salt).digest("hex");
}

const countryNames: Record<string, string> = {
  RU: "Россия", US: "США", DE: "Германия", GB: "Великобритания",
  FR: "Франция", UA: "Украина", KZ: "Казахстан", BY: "Беларусь",
  PL: "Польша", TR: "Турция", UZ: "Узбекистан", AZ: "Азербайджан",
  AM: "Армения", GE: "Грузия", MD: "Молдова", KG: "Кыргызстан",
  CN: "Китай", IN: "Индия", BR: "Бразилия", JP: "Япония",
  KR: "Южная Корея", IT: "Италия", ES: "Испания", NL: "Нидерланды",
  SE: "Швеция", NO: "Норвегия", FI: "Финляндия", CZ: "Чехия",
  CA: "Канада", AU: "Австралия", IL: "Израиль", AE: "ОАЭ",
};

export async function POST(
  req: NextRequest,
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

  const forwarded = req.headers.get("x-forwarded-for");
  const rawIp = forwarded ? forwarded.split(",")[0].trim() : "127.0.0.1";
  const ipHash = hashIp(rawIp);

  if (hasRecentView(botId, ipHash)) {
    return NextResponse.json({ status: "duplicate" });
  }

  const geoCountry = req.headers.get("x-vercel-ip-country") || "XX";
  const country = countryNames[geoCountry] || geoCountry || "Другие";

  addView({
    botId,
    viewedAt: new Date(),
    ipHash,
    country,
    countryCode: geoCountry,
    city: req.headers.get("x-vercel-ip-city") || "",
  });

  return NextResponse.json({ status: "ok" });
}
