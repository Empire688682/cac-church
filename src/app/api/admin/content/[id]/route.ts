import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth/guards";
import { readDb, writeDb } from "@/lib/db/localDb";
import type { ContentStatus, ContentPriority, ContentType, TargetType } from "@/lib/db/localDb";

interface Params {
  params: Promise<{ id: string }>;
}

// ─── GET single content item (admin) ───────────────────────────
export async function GET(_req: NextRequest, { params }: Params) {
  try {
    const session = await getSession();
    if (!session?.userId)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (session.role !== "admin")
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });

    const { id } = await params;
    const db = readDb();
    const item = db.content.find((c) => c.id === id);

    if (!item)
      return NextResponse.json({ error: "Content not found" }, { status: 404 });

    return NextResponse.json({ data: item });
  } catch (err) {
    console.error("GET /api/admin/content/[id] error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// ─── PUT: Update content ───────────────────────────────────────
export async function PUT(req: NextRequest, { params }: Params) {
  try {
    const session = await getSession();
    if (!session?.userId)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (session.role !== "admin")
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });

    const { id } = await params;
    const body = await req.json();
    const {
      type, title, bodyText, mediaUrl, targetType,
      targetId, status, priority, isPinned, scheduledFor,
    } = body;

    const db = readDb();
    const index = db.content.findIndex((c) => c.id === id);

    if (index === -1)
      return NextResponse.json({ error: "Content not found" }, { status: 404 });

    const existing = db.content[index];
    const now = new Date().toISOString();
    const wasPublished = existing.status !== "published";
    const nowPublishing = status === "published";

    const updated = {
      ...existing,
      type:       (type ?? existing.type) as ContentType,
      title:      (title ?? existing.title).trim(),
      body:       (bodyText ?? existing.body).trim(),
      mediaUrl:   mediaUrl ?? existing.mediaUrl,
      targetType: (targetType ?? existing.targetType) as TargetType,
      targetId:   targetId ?? existing.targetId,
      status:     (status ?? existing.status) as ContentStatus,
      priority:   (priority ?? existing.priority) as ContentPriority,
      isPinned:   isPinned !== undefined ? isPinned : existing.isPinned,
      scheduledFor: scheduledFor ?? existing.scheduledFor,
      publishDate: nowPublishing && wasPublished ? now : existing.publishDate,
      updatedAt: now,
      auditLog: [
        ...existing.auditLog,
        { action: "updated", at: now, by: session.userId },
      ],
    };

    db.content[index] = updated;

    // Notify users if newly published
    if (wasPublished && nowPublishing) {
      const notifs = db.users
        .filter((u) => {
          if (u.id === session.userId) return false;
          if (updated.targetType === "all") return true;
          if (updated.targetType === "role") return u.role === updated.targetId;
          if (updated.targetType === "user") return u.id === updated.targetId;
          return false;
        })
        .map((u) => ({
          id: `notif-${updated.id}-${u.id}-upd`,
          contentId: updated.id,
          recipientId: u.id,
          title: updated.title,
          body: updated.body.slice(0, 120),
          type: updated.type,
          isRead: false,
          createdAt: now,
        }));

      db.cmsNotifications.push(...notifs);
    }

    writeDb(db);
    return NextResponse.json({ success: true, data: updated });
  } catch (err) {
    console.error("PUT /api/admin/content/[id] error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// ─── DELETE: Archive content (soft delete) ────────────────────
export async function DELETE(_req: NextRequest, { params }: Params) {
  try {
    const session = await getSession();
    if (!session?.userId)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (session.role !== "admin")
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });

    const { id } = await params;
    const db = readDb();
    const index = db.content.findIndex((c) => c.id === id);

    if (index === -1)
      return NextResponse.json({ error: "Content not found" }, { status: 404 });

    const now = new Date().toISOString();
    db.content[index] = {
      ...db.content[index],
      status: "archived",
      archivedAt: now,
      updatedAt: now,
      auditLog: [
        ...db.content[index].auditLog,
        { action: "archived", at: now, by: session.userId },
      ],
    };

    writeDb(db);
    return NextResponse.json({ success: true, message: "Content archived successfully" });
  } catch (err) {
    console.error("DELETE /api/admin/content/[id] error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
