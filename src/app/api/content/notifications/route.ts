import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth/guards";
import { readDb, writeDb } from "@/lib/db/localDb";

// ─── GET: User's CMS notifications ────────────────────────────
export async function GET(_req: NextRequest) {
  try {
    const session = await getSession();
    if (!session?.userId)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const db = readDb();
    const userNotifs = db.cmsNotifications
      .filter((n) => n.recipientId === session.userId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 50); // limit to latest 50

    const unreadCount = userNotifs.filter((n) => !n.isRead).length;

    return NextResponse.json({ notifications: userNotifs, unreadCount });
  } catch (err) {
    console.error("GET /api/content/notifications error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// ─── PATCH: Mark notification(s) as read ─────────────────────
export async function PATCH(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session?.userId)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const { ids, markAll } = body; // ids: string[] or markAll: true

    const db = readDb();

    db.cmsNotifications = db.cmsNotifications.map((n) => {
      if (n.recipientId !== session.userId) return n;
      if (markAll || (Array.isArray(ids) && ids.includes(n.id))) {
        return { ...n, isRead: true };
      }
      return n;
    });

    writeDb(db);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("PATCH /api/content/notifications error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
