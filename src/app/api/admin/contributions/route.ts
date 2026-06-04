import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth/guards";
import { readDb } from "@/lib/db/localDb";

export async function GET(_req: NextRequest) {
  try {
    const session = await getSession();
    if (!session || !session.userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (session.role !== "admin") {
      return NextResponse.json({ error: "Forbidden: Admin role required" }, { status: 403 });
    }

    const db = readDb();
    const allContributions = db.contributions.filter((c) => !c.deleted);

    return NextResponse.json({ contributions: allContributions });
  } catch (error) {
    console.error("GET /api/admin/contributions error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
