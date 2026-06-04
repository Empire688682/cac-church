"use client";
import React, { useState, useRef, useEffect, useCallback } from "react";
import { formatRelative } from "@/lib/utils/date";
import { cn } from "@/lib/utils/cn";
import type { ContentType } from "@/lib/db/localDb";

const typeIcon: Record<string, string> = {
  announcement:        "📢",
  contribution:        "💰",
  contribution_update: "💰",
  attendance:          "✅",
  welfare:             "❤️",
  event:               "📅",
  notification:        "🔔",
  post:                "📝",
  system_message:      "📡",
  system:              "⚙️",
};

interface CmsNotif {
  id: string;
  contentId: string;
  title: string;
  body: string;
  type: ContentType | string;
  isRead: boolean;
  createdAt: string;
  link?: string;
}

export default function NotificationBell() {
  const [open, setOpen]           = useState(false);
  const [notes, setNotes]         = useState<CmsNotif[]>([]);
  const [unreadCount, setUnread]  = useState(0);
  const [loading, setLoading]     = useState(false);
  const ref                       = useRef<HTMLDivElement>(null);

  // ── Fetch from API ──────────────────────────────────────────
  const fetchNotifications = useCallback(async () => {
    try {
      const res = await fetch("/api/content/notifications");
      if (!res.ok) return;
      const data = await res.json();
      setNotes(data.notifications ?? []);
      setUnread(data.unreadCount ?? 0);
    } catch { /* silent */ }
  }, []);

  useEffect(() => {
    fetchNotifications();
    // Poll every 30s so new admin-published content shows up
    const interval = setInterval(fetchNotifications, 30_000);
    return () => clearInterval(interval);
  }, [fetchNotifications]);

  // ── Close on outside click ──────────────────────────────────
  useEffect(() => {
    function handle(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, []);

  // ── Mark all read ───────────────────────────────────────────
  async function markAll() {
    setNotes((n) => n.map((x) => ({ ...x, isRead: true })));
    setUnread(0);
    try {
      await fetch("/api/content/notifications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ markAll: true }),
      });
    } catch { /* silent */ }
  }

  // ── Mark single ─────────────────────────────────────────────
  async function markOne(id: string) {
    setNotes((n) => n.map((x) => (x.id === id ? { ...x, isRead: true } : x)));
    setUnread((u) => Math.max(0, u - 1));
    try {
      await fetch("/api/content/notifications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: [id] }),
      });
    } catch { /* silent */ }
  }

  return (
    <div className="relative" ref={ref}>
      <button
        id="notification-bell"
        onClick={() => { setOpen((o) => !o); if (!open) fetchNotifications(); }}
        className="relative w-9 h-9 rounded-full flex items-center justify-center text-[var(--color-text-muted)] hover:bg-[var(--color-surface-raised)] hover:text-[var(--color-text)] transition-all"
        aria-label="Notifications"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1 animate-pulse">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-11 w-80 rounded-2xl shadow-xl border border-[var(--color-border)] bg-[var(--color-surface)] z-50 animate-scale-in overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--color-border)]">
            <span className="font-semibold text-sm text-[var(--color-text)]">
              Notifications
              {unreadCount > 0 && (
                <span className="ml-2 text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-red-500 text-white">
                  {unreadCount}
                </span>
              )}
            </span>
            {unreadCount > 0 && (
              <button
                onClick={markAll}
                className="text-xs text-gold-500 hover:text-gold-400 font-medium transition-colors"
              >
                Mark all read
              </button>
            )}
          </div>

          {/* List */}
          <div className="max-h-80 overflow-y-auto divide-y divide-[var(--color-border)]">
            {notes.length === 0 ? (
              <div className="text-center py-10">
                <div className="text-3xl mb-2 opacity-30">🔔</div>
                <p className="text-sm text-[var(--color-text-muted)]">No notifications yet</p>
                <p className="text-xs text-[var(--color-text-subtle)] mt-1">
                  Admin-published content will appear here
                </p>
              </div>
            ) : (
              notes.map((n) => (
                <div
                  key={n.id}
                  className={cn(
                    "px-4 py-3 hover:bg-[var(--color-surface-raised)] transition-colors cursor-pointer",
                    !n.isRead && "bg-blue-500/5 border-l-2 border-l-blue-500"
                  )}
                  onClick={() => markOne(n.id)}
                >
                  <div className="flex gap-3 items-start">
                    <span className="text-lg shrink-0 mt-0.5">{typeIcon[n.type] ?? "🔔"}</span>
                    <div className="min-w-0 flex-1">
                      <p className={cn(
                        "text-sm truncate leading-snug",
                        !n.isRead ? "font-semibold text-[var(--color-text)]" : "font-medium text-[var(--color-text-muted)]"
                      )}>
                        {n.title}
                      </p>
                      <p className="text-xs text-[var(--color-text-muted)] mt-0.5 line-clamp-2 leading-relaxed">
                        {n.body}
                      </p>
                      <p className="text-[11px] text-[var(--color-text-subtle)] mt-1">
                        {formatRelative(n.createdAt)}
                      </p>
                    </div>
                    {!n.isRead && (
                      <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0 mt-1.5 flex-shrink-0" />
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          <div className="px-4 py-2.5 border-t border-[var(--color-border)] flex items-center justify-between">
            <span className="text-[10px] text-[var(--color-text-subtle)]">
              {notes.length} total • updates every 30s
            </span>
            <button
              onClick={fetchNotifications}
              className="text-xs text-gold-500 hover:text-gold-400 font-medium transition-colors"
            >
              Refresh ↻
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
