import { NextRequest, NextResponse } from "next/server";

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin2026";
const ADMIN_TOKEN = `admin-token-${ADMIN_PASSWORD}`;

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body || !body.password) {
    return NextResponse.json({ message: "Invalid request body" }, { status: 400 });
  }

  if (body.password !== ADMIN_PASSWORD) {
    return NextResponse.json({ message: "Invalid password" }, { status: 401 });
  }

  return NextResponse.json({ token: ADMIN_TOKEN, message: "Login successful" });
}
