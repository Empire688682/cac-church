import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth/guards";
import { readDb } from "@/lib/db/localDb";

export async function GET(_req: NextRequest) {
  try {
    const session = await getSession();
    if (!session || !session.userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const db = readDb();
    const userContributions = db.contributions.filter(
      (c) => c.userId === session.userId && !c.deleted
    );

    return NextResponse.json({ contributions: userContributions });
  } catch (error) {
    console.error("GET /api/contributions/user error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
