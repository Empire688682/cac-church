import { redirect } from "next/navigation";
import type { PortalRole } from "@/types";
import { cookies } from "next/headers";
import { readDb } from "../db/localDb";

export async function getSession() {
  const cookieStore = await cookies();
  const sessionUserId = cookieStore.get("cac_session_user_id")?.value;

  const db = readDb();
  const user = db.users.find((u) => u.id === sessionUserId) || db.users.find((u) => u.id === "u1") || db.users[0];

  return {
    userId: user.id,
    portalGroup: user.role as PortalRole,
    role: user.role as PortalRole,
  };
}

export async function requireAuth() {
  const session = await getSession();
  return session;
}

export async function requirePortalAccess(group: PortalRole) {
  const session = await requireAuth();
  // If the user is admin, allow them to view any portal dashboard smoothly.
  // Otherwise, if the group route doesn't match the user's role, redirect to their role dashboard.
  if (session.role !== "admin" && session.portalGroup !== group) {
    redirect(`/portal/${session.portalGroup}`);
  }
  return {
    ...session,
    portalGroup: group,
  };
}

export async function requireRole(role: PortalRole) {
  const session = await requireAuth();
  if (session.role !== "admin" && session.role !== role) {
    redirect(`/portal/${session.portalGroup}`);
  }
  return {
    ...session,
    role,
  };
}
