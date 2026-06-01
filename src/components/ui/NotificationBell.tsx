"use client";
import React, { useState, useRef, useEffect } from "react";
import { mockNotifications } from "@/lib/mock/data";
import { formatRelative } from "@/lib/utils/date";
import { cn } from "@/lib/utils/cn";

const typeIcon: Record<string, string> = {
  announcement: "📢",
  contribution: "💰",
  attendance:   "✅",
  welfare:      "❤️",
  event:        "📅",
  system:       "⚙️",
};

export default function NotificationBell() {
  const [open, setOpen]     = useState(false);
  const [notes, setNotes]   = useState(mockNotifications);
  const ref                 = useRef<HTMLDivElement>(null);
  const unread              = notes.filter(n => !n.isRead).length;

  useEffect(() => {
    function handle(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, []);

  function markAll() {
    setNotes(n => n.map(x => ({ ...x, isRead: true })));
  }

  return (
    <div className="relative" ref={ref}>
      <button
        id="notification-bell"
        onClick={() => setOpen(o => !o)}
        className="relative w-9 h-9 rounded-full flex items-center justify-center text-[var(--color-text-muted)] hover:bg-[var(--color-surface-raised)] hover:text-[var(--color-text)] transition-all"
        aria-label="Notifications"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
        {unread > 0 && (
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse-gold">
            {unread}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-11 w-80 rounded-2xl shadow-xl border border-[var(--color-border)] bg-[var(--color-surface)] z-50 animate-scale-in overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--color-border)]">
            <span className="font-semibold text-sm text-[var(--color-text)]">Notifications</span>
            {unread > 0 && (
              <button onClick={markAll} className="text-xs text-gold-500 hover:text-gold-400 font-medium transition-colors">
                Mark all read
              </button>
            )}
          </div>
          <div className="max-h-80 overflow-y-auto divide-y divide-[var(--color-border-muted)]">
            {notes.length === 0 ? (
              <p className="text-center py-8 text-sm text-[var(--color-text-muted)]">No notifications</p>
            ) : (
              notes.map(n => (
                <div
                  key={n.id}
                  className={cn(
                    "px-4 py-3 hover:bg-[var(--color-surface-raised)] transition-colors cursor-pointer",
                    !n.isRead && "bg-blue-50/50 dark:bg-blue-950/20"
                  )}
                  onClick={() => setNotes(prev => prev.map(x => x.id === n.id ? { ...x, isRead: true } : x))}
                >
                  <div className="flex gap-3">
                    <span className="text-lg shrink-0">{typeIcon[n.type] ?? "🔔"}</span>
                    <div className="min-w-0">
                      <p className={cn("text-sm truncate", !n.isRead ? "font-semibold text-[var(--color-text)]" : "font-medium text-[var(--color-text-muted)]")}>{n.title}</p>
                      <p className="text-xs text-[var(--color-text-muted)] mt-0.5 line-clamp-2">{n.body}</p>
                      <p className="text-[11px] text-[var(--color-text-subtle)] mt-1">{formatRelative(n.createdAt)}</p>
                    </div>
                    {!n.isRead && <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0 mt-1" />}
                  </div>
                </div>
              ))
            )}
          </div>
          <div className="px-4 py-2.5 border-t border-[var(--color-border)] text-center">
            <button className="text-xs text-gold-500 hover:text-gold-400 font-medium transition-colors">
              View all notifications →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
