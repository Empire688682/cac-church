import { NextRequest, NextResponse } from "next/server";

export async function GET(_req: NextRequest) {
  // TODO: fetch contributions for authenticated user from DB
  return NextResponse.json({ contributions: [] });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  // TODO: validate with contributionSchema, save to DB
  return NextResponse.json({ success: true, data: body }, { status: 201 });
}
