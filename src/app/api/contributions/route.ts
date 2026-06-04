import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth/guards";
import { readDb, writeDb, DatabaseContribution } from "@/lib/db/localDb";
import { generateRef } from "@/lib/utils/currency";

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
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session || !session.userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (session.role !== "admin") {
      return NextResponse.json({ error: "Forbidden: Admin role required" }, { status: 403 });
    }

    const body = await req.json();
    const { userId, amount, title, description, date } = body;

    if (!userId || !amount || !title || !date) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const db = readDb();
    const targetUser = db.users.find((u) => u.id === userId);
    if (!targetUser) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const newContrib: DatabaseContribution = {
      id: `c-db-${Date.now()}`,
      userId,
      userName: targetUser.name,
      type: "anniversary",
      typeLabel: title,
      amount: parseFloat(amount),
      date,
      reference: generateRef(),
      notes: description || "",
      verified: true,
      group: targetUser.role,
      title,
      description: description || "",
      deleted: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    db.contributions.push(newContrib);
    writeDb(db);

    return NextResponse.json({ success: true, data: newContrib }, { status: 201 });
  } catch (error) {
    console.error("POST /api/contributions error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
