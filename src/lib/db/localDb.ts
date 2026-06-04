import fs from "fs";
import path from "path";
import { mockUsers, mockContributions } from "../mock/data";
import type { User, Contribution, PortalRole } from "@/types";

const dbPath = path.join(process.cwd(), "src/lib/db/db.json");

export interface DatabaseContribution extends Contribution {
  title: string;
  description?: string;
  deleted: boolean;
  createdAt: string;
  updatedAt: string;
}

// ─── CMS Content Model ────────────────────────────────────────
export type ContentType =
  | "announcement"
  | "notification"
  | "post"
  | "event"
  | "system_message"
  | "contribution_update";

export type TargetType = "all" | "role" | "user";
export type ContentStatus = "draft" | "published" | "scheduled" | "archived";
export type ContentPriority = "urgent" | "high" | "normal" | "low";

export interface CmsContent {
  id: string;
  type: ContentType;
  title: string;
  body: string;
  mediaUrl?: string;
  targetType: TargetType;
  targetId?: string;           // role name or userId depending on targetType
  status: ContentStatus;
  priority: ContentPriority;
  isPinned: boolean;
  publishDate: string;         // ISO — when it was/will be published
  scheduledFor?: string;       // ISO — for scheduled status
  createdBy: string;           // userId of admin
  createdAt: string;
  updatedAt: string;
  archivedAt?: string;
  auditLog: { action: string; at: string; by: string }[];
}

// ─── CMS Notification (generated on publish) ─────────────────
export interface CmsNotification {
  id: string;
  contentId: string;
  recipientId: string;         // userId — "all" means broadcast
  title: string;
  body: string;
  type: ContentType;
  isRead: boolean;
  createdAt: string;
  link?: string;
}

export interface DbSchema {
  users: User[];
  contributions: DatabaseContribution[];
  content: CmsContent[];
  cmsNotifications: CmsNotification[];
}

function initDb() {
  const dir = path.dirname(dbPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  if (!fs.existsSync(dbPath)) {
    // Populate with existing data
    const initialContributions: DatabaseContribution[] = mockContributions.map((c) => ({
      ...c,
      title: c.typeLabel,
      description: c.notes || "",
      deleted: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }));

    const seedContent: CmsContent[] = [
      {
        id: "cms-seed-1",
        type: "announcement",
        title: "Annual Convention 2026 — Registration Now Open",
        body: "The CAC Annual Convention is scheduled for July 14–18 at the National HQ in Ile-Ife. All departments must submit attendance lists by June 30th. Transportation will be coordinated by the church office.",
        targetType: "all",
        status: "published",
        priority: "urgent",
        isPinned: true,
        publishDate: new Date().toISOString(),
        createdBy: "u10",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        auditLog: [{ action: "created", at: new Date().toISOString(), by: "u10" }],
      },
      {
        id: "cms-seed-2",
        type: "contribution_update",
        title: "June Anniversary Dues — Collection in Progress",
        body: "Anniversary dues collection for all departments is now underway. Members are encouraged to pay promptly. Admins will verify and log all payments in the contributions ledger.",
        targetType: "all",
        status: "published",
        priority: "high",
        isPinned: false,
        publishDate: new Date().toISOString(),
        createdBy: "u10",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        auditLog: [{ action: "created", at: new Date().toISOString(), by: "u10" }],
      },
      {
        id: "cms-seed-3",
        type: "notification",
        title: "Youth Night of Fire — June 7th Reminder",
        body: "A reminder that the Youth Night of Fire programme holds on June 7th at 6PM in the CAC Main Auditorium. Transport will be arranged from church premises.",
        targetType: "role",
        targetId: "youth",
        status: "published",
        priority: "high",
        isPinned: false,
        publishDate: new Date().toISOString(),
        createdBy: "u10",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        auditLog: [{ action: "created", at: new Date().toISOString(), by: "u10" }],
      },
    ];

    const initialData: DbSchema = {
      users: mockUsers,
      contributions: initialContributions,
      content: seedContent,
      cmsNotifications: [],
    };

    fs.writeFileSync(dbPath, JSON.stringify(initialData, null, 2), "utf8");
  }
}

export function readDb(): DbSchema {
  initDb();
  try {
    const raw = fs.readFileSync(dbPath, "utf8");
    const parsed = JSON.parse(raw);
    // Migrate older DB files that lack CMS tables
    if (!parsed.content) parsed.content = [];
    if (!parsed.cmsNotifications) parsed.cmsNotifications = [];
    return parsed;
  } catch (error) {
    console.error("Failed to read database file, returning empty schema", error);
    return { users: [], contributions: [], content: [], cmsNotifications: [] };
  }
}

export function writeDb(data: DbSchema) {
  initDb();
  try {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), "utf8");
  } catch (error) {
    console.error("Failed to write to database file", error);
  }
}
