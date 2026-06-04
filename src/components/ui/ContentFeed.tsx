"use client";
import React, { useState, useEffect } from "react";
import type { CmsContent } from "@/lib/db/localDb";
import { formatRelative } from "@/lib/utils/date";

const TYPE_ICON: Record<string, string> = {
  announcement:        "📢",
  notification:        "🔔",
  event:               "📅",
  post:                "📝",
  system_message:      "📡",
  contribution_update: "💰",
};

const PRIORITY_CLASS: Record<string, string> = {
  urgent: "bg-red-500/10 text-red-500 border-red-500/25 animate-pulse",
  high:   "bg-amber-500/10 text-amber-500 border-amber-500/25",
  normal: "bg-blue-500/10 text-blue-500 border-blue-500/25",
  low:    "bg-slate-500/10 text-slate-400 border-slate-500/25",
};

interface ContentFeedProps {
  maxItems?: number;
}

export default function ContentFeed({ maxItems = 5 }: ContentFeedProps) {
  const [feed, setFeed]     = useState<CmsContent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/content/feed");
        if (res.ok) {
          const data = await res.json();
          setFeed((data.feed ?? []).slice(0, maxItems));
        }
      } catch {
        /* silent — non-critical widget */
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [maxItems]);

  if (loading) {
    return (
      <div className="flex flex-col gap-2 py-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-14 rounded-xl bg-white/5 animate-pulse" />
        ))}
      </div>
    );
  }

  if (feed.length === 0) {
    return (
      <p className="text-xs text-[var(--color-text-muted)] text-center py-6">
        No updates from admin yet.
      </p>
    );
  }

  return (
    <div className="flex flex-col divide-y divide-[var(--color-border)]">
      {feed.map((item) => (
        <div key={item.id} className="py-3 flex gap-3 items-start first:pt-0">
          {/* Icon */}
          <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-sm shrink-0 mt-0.5">
            {item.isPinned ? "📌" : (TYPE_ICON[item.type] ?? "🔔")}
          </div>

          {/* Content */}
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
              <span className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded border ${PRIORITY_CLASS[item.priority]}`}>
                {item.priority}
              </span>
              {item.isPinned && (
                <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/25">
                  pinned
                </span>
              )}
              <span className="text-[10px] text-[var(--color-text-subtle)]">
                {formatRelative(item.publishDate)}
              </span>
            </div>
            <h4 className="text-sm font-bold text-[var(--color-text)] leading-snug truncate">
              {item.title}
            </h4>
            <p className="text-xs text-[var(--color-text-muted)] mt-0.5 line-clamp-2 leading-relaxed">
              {item.body}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
