import { NextRequest, NextResponse } from "next/server";
import { getBots } from "@/lib/store";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category") || undefined;
  const search = searchParams.get("search") || undefined;
  const sortBy = searchParams.get("sortBy") || undefined;

  const bots = getBots({ categorySlug: category, search, sortBy });
  return NextResponse.json(bots);
}
