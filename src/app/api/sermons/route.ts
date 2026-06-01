import { NextRequest, NextResponse } from "next/server";

export async function GET(_req: NextRequest) {
  // TODO: fetch sermons from DB, support pagination
  return NextResponse.json({ sermons: [] });
}
