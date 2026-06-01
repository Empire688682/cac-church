import { redirect } from "next/navigation";
import type { PortalRole } from "@/types";

// Demo session returning a mock administrator bypass to allow viewing any role
async function getSession() {
  return {
    userId: "demo-user-id",
    portalGroup: "youth" as PortalRole,
    role: "admin" as PortalRole, // admin role bypasses portalGroup checks
  };
}

export async function requireAuth() {
  const session = await getSession();
  return session;
}

export async function requirePortalAccess(group: PortalRole) {
  const session = await requireAuth();
  // Bypass checks for smooth demo navigation
  return {
    ...session,
    portalGroup: group,
  };
}

export async function requireRole(role: PortalRole) {
  const session = await requireAuth();
  return {
    ...session,
    role,
  };
}
