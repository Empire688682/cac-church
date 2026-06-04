import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth/guards";
import { readDb } from "@/lib/db/localDb";

// ─── GET: User content feed (published, relevant to their role) ──
export async function GET(_req: NextRequest) {
  try {
    const session = await getSession();
    if (!session?.userId)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const db = readDb();
    const userRole = db.users.find((u) => u.id === session.userId)?.role ?? "youth";

    // Fetch published content targeted at this user
    const feed = db.content.filter((c) => {
      if (c.status !== "published") return false;
      if (c.targetType === "all") return true;
      if (c.targetType === "role") return c.targetId === userRole;
      if (c.targetType === "user") return c.targetId === session.userId;
      return false;
    });

    // Sort: pinned first, then newest
    feed.sort((a, b) => {
      if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
      return new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime();
    });

    return NextResponse.json({ feed, total: feed.length });
  } catch (err) {
    console.error("GET /api/content/feed error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
