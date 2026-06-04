import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth/guards";
import { readDb, writeDb } from "@/lib/db/localDb";
import type {
  CmsContent, CmsNotification, ContentType,
  TargetType, ContentStatus, ContentPriority,
} from "@/lib/db/localDb";

// ─── GET: List all content (admin) ────────────────────────────
export async function GET(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session?.userId)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (session.role !== "admin")
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });

    const { searchParams } = new URL(req.url);
    const typeFilter   = searchParams.get("type");
    const statusFilter = searchParams.get("status");

    const db = readDb();
    let content = db.content;

    if (typeFilter)   content = content.filter((c) => c.type === typeFilter);
    if (statusFilter) content = content.filter((c) => c.status === statusFilter);

    // Sort: pinned first, then by publishDate desc
    content.sort((a, b) => {
      if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
      return new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime();
    });

    return NextResponse.json({ content, total: content.length });
  } catch (err) {
    console.error("GET /api/admin/content error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// ─── POST: Create new content ──────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session?.userId)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (session.role !== "admin")
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });

    const body = await req.json();
    const {
      type, title, body: bodyText, mediaUrl, targetType,
      targetId, status, priority, isPinned, scheduledFor,
    } = body;

    if (!type || !title || !bodyText || !targetType) {
      return NextResponse.json(
        { error: "Missing required fields: type, title, body, targetType" },
        { status: 400 }
      );
    }

    const now = new Date().toISOString();
    const newContent: CmsContent = {
      id: `cms-${Date.now()}`,
      type: type as ContentType,
      title: title.trim(),
      body: bodyText.trim(),
      mediaUrl: mediaUrl || undefined,
      targetType: targetType as TargetType,
      targetId: targetId || undefined,
      status: (status || "draft") as ContentStatus,
      priority: (priority || "normal") as ContentPriority,
      isPinned: isPinned === true,
      publishDate: status === "published" ? now : (scheduledFor || now),
      scheduledFor: scheduledFor || undefined,
      createdBy: session.userId,
      createdAt: now,
      updatedAt: now,
      auditLog: [{ action: "created", at: now, by: session.userId }],
    };

    const db = readDb();
    db.content.unshift(newContent);

    // Generate notifications for published content
    if (newContent.status === "published") {
      const notifs = buildNotifications(newContent, db.users, session.userId);
      db.cmsNotifications.push(...notifs);
    }

    writeDb(db);

    return NextResponse.json({ success: true, data: newContent }, { status: 201 });
  } catch (err) {
    console.error("POST /api/admin/content error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// ─── Notification generator ────────────────────────────────────
function buildNotifications(
  content: CmsContent,
  users: { id: string; role: string }[],
  adminId: string,
): CmsNotification[] {
  const now = new Date().toISOString();
  const link = `/portal/{role}/announcements`;

  if (content.targetType === "all") {
    return users
      .filter((u) => u.id !== adminId)
      .map((u) => ({
        id: `notif-${content.id}-${u.id}`,
        contentId: content.id,
        recipientId: u.id,
        title: content.title,
        body: content.body.slice(0, 120) + (content.body.length > 120 ? "…" : ""),
        type: content.type,
        isRead: false,
        createdAt: now,
        link,
      }));
  }

  if (content.targetType === "role" && content.targetId) {
    return users
      .filter((u) => u.role === content.targetId && u.id !== adminId)
      .map((u) => ({
        id: `notif-${content.id}-${u.id}`,
        contentId: content.id,
        recipientId: u.id,
        title: content.title,
        body: content.body.slice(0, 120) + (content.body.length > 120 ? "…" : ""),
        type: content.type,
        isRead: false,
        createdAt: now,
        link,
      }));
  }

  if (content.targetType === "user" && content.targetId) {
    return [{
      id: `notif-${content.id}-${content.targetId}`,
      contentId: content.id,
      recipientId: content.targetId,
      title: content.title,
      body: content.body.slice(0, 120) + (content.body.length > 120 ? "…" : ""),
      type: content.type,
      isRead: false,
      createdAt: now,
      link,
    }];
  }

  return [];
}
