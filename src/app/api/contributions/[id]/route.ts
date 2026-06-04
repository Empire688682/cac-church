import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth/guards";
import { readDb, writeDb } from "@/lib/db/localDb";

interface Params {
  params: Promise<{ id: string }>;
}

export async function PUT(req: NextRequest, { params }: Params) {
  try {
    const session = await getSession();
    if (!session || !session.userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (session.role !== "admin") {
      return NextResponse.json({ error: "Forbidden: Admin role required" }, { status: 403 });
    }

    const { id } = await params;
    const body = await req.json();
    const { amount, title, description, date } = body;

    const db = readDb();
    const index = db.contributions.findIndex((c) => c.id === id && !c.deleted);

    if (index === -1) {
      return NextResponse.json({ error: "Contribution not found" }, { status: 404 });
    }

    const existing = db.contributions[index];

    db.contributions[index] = {
      ...existing,
      amount: amount !== undefined ? parseFloat(amount) : existing.amount,
      title: title !== undefined ? title : existing.title,
      typeLabel: title !== undefined ? title : existing.typeLabel,
      description: description !== undefined ? description : existing.description,
      notes: description !== undefined ? description : existing.notes,
      date: date !== undefined ? date : existing.date,
      updatedAt: new Date().toISOString(),
    };

    writeDb(db);

    return NextResponse.json({ success: true, data: db.contributions[index] });
  } catch (error) {
    console.error("PUT /api/contributions/[id] error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  try {
    const session = await getSession();
    if (!session || !session.userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (session.role !== "admin") {
      return NextResponse.json({ error: "Forbidden: Admin role required" }, { status: 403 });
    }

    const { id } = await params;

    const db = readDb();
    const index = db.contributions.findIndex((c) => c.id === id && !c.deleted);

    if (index === -1) {
      return NextResponse.json({ error: "Contribution not found" }, { status: 404 });
    }

    // Perform soft-delete
    db.contributions[index].deleted = true;
    db.contributions[index].updatedAt = new Date().toISOString();

    writeDb(db);

    return NextResponse.json({ success: true, message: "Contribution soft-deleted successfully" });
  } catch (error) {
    console.error("DELETE /api/contributions/[id] error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
