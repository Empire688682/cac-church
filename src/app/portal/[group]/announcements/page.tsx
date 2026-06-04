"use client";
import React, { useState, useEffect } from "react";
import type { PortalRole } from "@/config/site";
import { portalConfig } from "@/config/site";
import { mockAnnouncements } from "@/lib/mock/data";
import { formatDate } from "@/lib/utils/date";
import type { Announcement } from "@/types";

interface PageProps {
  params: Promise<{ group: string }>;
}

export default function AnnouncementsPage({ params }: PageProps) {
  const resolvedParams = React.use(params);
  const role = resolvedParams.group as PortalRole;

  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [activeTab, setActiveTab] = useState<"all" | "General" | "Event" | "Finance" | "Notice">("all");

  useEffect(() => {
    async function load() {
      const list = mockAnnouncements.filter(
        (a) => a.targetGroups === "all" || (Array.isArray(a.targetGroups) && a.targetGroups.includes(role))
      );

      try {
        const res = await fetch("/api/content/feed");
        if (res.ok) {
          const data = await res.json();
          const dynamicList: Announcement[] = (data.feed ?? []).map((c: any) => {
            let category: "General" | "Event" | "Finance" | "Notice" = "General";
            if (c.type === "notification" || c.type === "system_message") category = "Notice";
            else if (c.type === "event") category = "Event";
            else if (c.type === "contribution_update") category = "Finance";

            return {
              id: c.id,
              title: c.title,
              body: c.body,
              priority: c.priority === "urgent" ? "urgent" : c.priority === "high" ? "high" : "normal",
              category,
              publishedAt: c.publishDate,
              authorName: "System Admin",
              authorRole: "CMS Administrator",
              isRead: false,
            };
          });

          setAnnouncements([...dynamicList, ...list]);
          return;
        }
      } catch {
        // fallback
      }
      setAnnouncements(list);
    }
    load();
  }, [role]);

  const tabs: ("all" | "General" | "Event" | "Finance" | "Notice")[] = [
    "all",
    "General",
    "Event",
    "Finance",
    "Notice",
  ];

  const filtered = activeTab === "all"
    ? announcements
    : announcements.filter((a) => a.category === activeTab);

  return (
    <div className="flex flex-col gap-6 animate-fade-in-up">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-[var(--color-text)]">Announcements</h1>
        <p className="text-xs text-[var(--color-text-muted)]">Stay informed on announcements, notices, and fellowship developments.</p>
      </div>

      {/* Tabs Filter */}
      <div className="flex gap-1.5 border-b border-[var(--color-border)] overflow-x-auto shrink-0 pb-1">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-xs font-bold capitalize transition-all border-b-2 -mb-[6px] shrink-0 ${
              activeTab === tab
                ? "border-gold-500 text-gold-500 font-extrabold"
                : "border-transparent text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
            }`}
          >
            {tab === "all" ? "All Updates" : tab}
          </button>
        ))}
      </div>

      {/* Announcements List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((ann) => (
          <div
            key={ann.id}
            className={`rounded-2xl border bg-[var(--color-surface)] p-5 flex flex-col gap-3 shadow-sm hover:shadow-md transition-all ${
              ann.priority === "urgent"
                ? "border-red-500/30 ring-1 ring-red-500/10"
                : ann.priority === "high"
                ? "border-amber-500/30"
                : "border-[var(--color-border)]"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded ${
                ann.priority === "urgent"
                  ? "bg-red-500/15 text-red-500"
                  : ann.priority === "high"
                  ? "bg-amber-500/15 text-amber-500"
                  : "bg-blue-500/15 text-blue-500"
              }`}>
                {ann.priority} Priority
              </span>
              <span className="text-[10px] text-[var(--color-text-subtle)] font-medium">
                {formatDate(ann.publishedAt)}
              </span>
            </div>

            <div>
              <h3 className="font-bold text-sm text-[var(--color-text)] leading-tight">
                {ann.title}
              </h3>
              <span className="inline-block bg-white/5 border border-white/5 rounded px-1.5 py-0.5 text-[9px] text-[var(--color-text-muted)] font-semibold mt-1">
                Category: {ann.category}
              </span>
            </div>

            <p className="text-xs text-[var(--color-text-muted)] leading-relaxed flex-1">
              {ann.body}
            </p>

            <div className="border-t border-white/5 pt-3 flex items-center gap-2 mt-2">
              <div className="w-6 h-6 rounded-full bg-gold-500 text-navy-950 flex items-center justify-center font-bold text-[10px]">
                ✍
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold text-[var(--color-text)] leading-tight truncate">
                  {ann.authorName}
                </p>
                <p className="text-[9px] text-[var(--color-text-muted)] leading-none truncate">
                  {ann.authorRole}
                </p>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full py-12 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] text-center text-xs text-[var(--color-text-muted)]">
            No announcements found in this category.
          </div>
        )}
      </div>
    </div>
  );
}
