"use client";
import React, { useState, useEffect, useCallback, useRef } from "react";
import type { PortalRole } from "@/config/site";
import type {
  CmsContent, ContentType, ContentStatus,
  ContentPriority, TargetType,
} from "@/lib/db/localDb";
import { formatDate } from "@/lib/utils/date";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

interface PageProps {
  params: Promise<{ group: string }>;
}

// ─── Meta maps ───────────────────────────────────────────────
const TYPE_META: Record<ContentType, { label: string; emoji: string; color: string }> = {
  announcement:        { label: "Announcement",       emoji: "📢", color: "bg-blue-500/10 text-blue-500 border-blue-500/25" },
  notification:        { label: "Notification",       emoji: "🔔", color: "bg-amber-500/10 text-amber-500 border-amber-500/25" },
  event:               { label: "Event Update",       emoji: "📅", color: "bg-purple-500/10 text-purple-500 border-purple-500/25" },
  post:                { label: "Post / Feed",        emoji: "📝", color: "bg-emerald-500/10 text-emerald-500 border-emerald-500/25" },
  system_message:      { label: "System Message",     emoji: "📡", color: "bg-slate-500/10 text-slate-400 border-slate-500/25" },
  contribution_update: { label: "Contribution Alert", emoji: "💰", color: "bg-gold-500/10 text-gold-500 border-gold-500/25" },
};

const PRIORITY_PILL: Record<ContentPriority, string> = {
  urgent: "bg-red-500/10 text-red-500 border border-red-500/25",
  high:   "bg-amber-500/10 text-amber-500 border border-amber-500/25",
  normal: "bg-blue-500/10 text-blue-400 border border-blue-500/25",
  low:    "bg-slate-500/10 text-slate-400 border border-slate-500/25",
};

const STATUS_PILL: Record<ContentStatus, string> = {
  published: "bg-emerald-500/10 text-emerald-500 border border-emerald-500/25",
  draft:     "bg-slate-500/10 text-slate-400 border border-slate-500/25",
  scheduled: "bg-purple-500/10 text-purple-400 border border-purple-500/25",
  archived:  "bg-red-500/10 text-red-400 border border-red-500/25",
};

const TARGET_OPTS = [
  { value: "all",        label: "🌐 All Members" },
  { value: "youth",      label: "🔥 Youth" },
  { value: "mothers",    label: "🌸 Mothers" },
  { value: "fathers",    label: "🛡️ Fathers" },
  { value: "workers",    label: "⚙️ Workers" },
  { value: "children",   label: "🌟 Children" },
  { value: "executives", label: "👑 Executives" },
];

function targetLabel(c: CmsContent) {
  if (c.targetType === "all") return "🌐 All";
  if (c.targetType === "user") return `👤 ${c.targetId}`;
  const found = TARGET_OPTS.find((o) => o.value === c.targetId);
  return found ? found.label : `👥 ${c.targetId}`;
}

// ─── Empty form state ────────────────────────────────────────
const EMPTY_FORM = {
  type: "announcement" as ContentType,
  title: "",
  body: "",
  mediaUrl: "",
  targetType: "all" as TargetType,
  targetRole: "all",
  targetUserId: "",
  status: "published" as ContentStatus,
  priority: "normal" as ContentPriority,
  isPinned: false,
  scheduledFor: "",
};

// ─── Component ───────────────────────────────────────────────
export default function AdminCMSPage({ params }: PageProps) {
  const resolvedParams = React.use(params);
  const role = resolvedParams.group as PortalRole;

  // ── Access guard ──────────────────────────────────────────
  if (role !== "admin") {
    return (
      <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-8 text-center">
        <div className="text-5xl mb-3">🚫</div>
        <h2 className="text-red-500 font-bold text-xl">Access Denied</h2>
        <p className="text-sm text-[var(--color-text-muted)] mt-2">
          The Content Management System is restricted to system administrators only.
        </p>
      </div>
    );
  }

  // ── State ────────────────────────────────────────────────
  const [items, setItems]           = useState<CmsContent[]>([]);
  const [loading, setLoading]       = useState(true);
  const [saving, setSaving]         = useState(false);
  const [tabType, setTabType]       = useState<ContentType | "all" | "archived">("all");
  const [tabStatus, setTabStatus]   = useState<ContentStatus | "all">("all");
  const [search, setSearch]         = useState("");
  const [showForm, setShowForm]     = useState(false);
  const [editItem, setEditItem]     = useState<CmsContent | null>(null);
  const [auditItem, setAuditItem]   = useState<CmsContent | null>(null);
  const [form, setForm]             = useState({ ...EMPTY_FORM });
  const [toast, setToast]           = useState<{ msg: string; ok: boolean } | null>(null);
  const toastTimer                  = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ── API helpers ──────────────────────────────────────────
  const showToast = (msg: string, ok = true) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ msg, ok });
    toastTimer.current = setTimeout(() => setToast(null), 3500);
  };

  const fetchContent = useCallback(async () => {
    try {
      const url = new URL("/api/admin/content", window.location.origin);
      if (tabType !== "all" && tabType !== "archived") url.searchParams.set("type", tabType);
      if (tabStatus !== "all") url.searchParams.set("status", tabStatus);
      const res = await fetch(url.toString());
      if (!res.ok) throw new Error();
      const data = await res.json();
      setItems(data.content ?? []);
    } catch {
      showToast("Failed to load content", false);
    } finally {
      setLoading(false);
    }
  }, [tabType, tabStatus]);

  useEffect(() => {
    setLoading(true);
    fetchContent();
  }, [fetchContent]);

  // ── Computed ─────────────────────────────────────────────
  const stats = {
    total:     items.length,
    published: items.filter((i) => i.status === "published").length,
    draft:     items.filter((i) => i.status === "draft").length,
    pinned:    items.filter((i) => i.isPinned).length,
  };

  const filtered = items.filter((c) => {
    const matchArchive = tabType === "archived" ? c.status === "archived" : c.status !== "archived";
    const matchSearch  = !search
      || c.title.toLowerCase().includes(search.toLowerCase())
      || c.body.toLowerCase().includes(search.toLowerCase());
    return matchArchive && matchSearch;
  });

  // ── Form handlers ────────────────────────────────────────
  const openCreate = () => {
    setEditItem(null);
    setForm({ ...EMPTY_FORM });
    setShowForm(true);
  };

  const openEdit = (item: CmsContent) => {
    setEditItem(item);
    setForm({
      type:        item.type,
      title:       item.title,
      body:        item.body,
      mediaUrl:    item.mediaUrl ?? "",
      targetType:  item.targetType,
      targetRole:  item.targetType === "role" ? (item.targetId ?? "all") : "all",
      targetUserId:item.targetType === "user" ? (item.targetId ?? "") : "",
      status:      item.status,
      priority:    item.priority,
      isPinned:    item.isPinned,
      scheduledFor:item.scheduledFor ?? "",
    });
    setShowForm(true);
  };

  const closeForm = () => { setShowForm(false); setEditItem(null); };

  function buildPayload() {
    const targetId = form.targetType === "role"
      ? (form.targetRole !== "all" ? form.targetRole : undefined)
      : form.targetType === "user"
      ? (form.targetUserId.trim() || undefined)
      : undefined;

    return {
      type:         form.type,
      title:        form.title.trim(),
      body:         form.body.trim(),
      mediaUrl:     form.mediaUrl.trim() || undefined,
      targetType:   form.targetType,
      targetId,
      status:       form.status,
      priority:     form.priority,
      isPinned:     form.isPinned,
      scheduledFor: form.status === "scheduled" ? form.scheduledFor : undefined,
    };
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.body.trim()) return;
    setSaving(true);

    try {
      if (editItem) {
        const res = await fetch(`/api/admin/content/${editItem.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...buildPayload(), bodyText: form.body.trim() }),
        });
        if (!res.ok) throw new Error((await res.json()).error);
        showToast("Content updated successfully");
      } else {
        const res = await fetch("/api/admin/content", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(buildPayload()),
        });
        if (!res.ok) throw new Error((await res.json()).error);
        showToast(form.status === "published" ? "Content published! Notifications sent ✓" : "Draft saved ✓");
      }
      closeForm();
      fetchContent();
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : "Failed to save", false);
    } finally {
      setSaving(false);
    }
  };

  const handleToggleStatus = async (item: CmsContent) => {
    const newStatus: ContentStatus = item.status === "published" ? "draft" : "published";
    try {
      const res = await fetch(`/api/admin/content/${item.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus, bodyText: item.body }),
      });
      if (!res.ok) throw new Error();
      showToast(newStatus === "published" ? "Published — notifications sent ✓" : "Moved to draft");
      fetchContent();
    } catch {
      showToast("Failed to update status", false);
    }
  };

  const handleTogglePin = async (item: CmsContent) => {
    try {
      const res = await fetch(`/api/admin/content/${item.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isPinned: !item.isPinned, bodyText: item.body }),
      });
      if (!res.ok) throw new Error();
      showToast(!item.isPinned ? "Content pinned ✓" : "Unpinned");
      fetchContent();
    } catch {
      showToast("Failed to update pin", false);
    }
  };

  const handleArchive = async (item: CmsContent) => {
    if (!confirm(`Archive "${item.title}"? It will be hidden from all users.`)) return;
    try {
      const res = await fetch(`/api/admin/content/${item.id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      showToast("Content archived (soft deleted)");
      fetchContent();
    } catch {
      showToast("Failed to archive", false);
    }
  };

  // ── Render ───────────────────────────────────────────────
  return (
    <div className="flex flex-col gap-6 animate-fade-in-up pb-10">

      {/* Toast */}
      {toast && (
        <div
          className={`fixed top-5 right-5 z-[100] px-5 py-3 rounded-2xl shadow-2xl border text-sm font-bold animate-scale-in flex items-center gap-2 ${
            toast.ok
              ? "bg-emerald-500 text-white border-emerald-400"
              : "bg-red-500 text-white border-red-400"
          }`}
        >
          {toast.ok ? "✓" : "✕"} {toast.msg}
        </div>
      )}

      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-extrabold px-2 py-0.5 rounded-full bg-gold-500/15 text-gold-500 border border-gold-500/30 uppercase">
              ⚡ Admin Only
            </span>
          </div>
          <h1 className="text-2xl font-extrabold text-[var(--color-text)]">
            Content Management System
          </h1>
          <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
            Create, publish, and manage all platform content. Published content auto-notifies targeted users.
          </p>
        </div>
        <Button variant="primary" onClick={openCreate} className="shrink-0">
          ✚ Create Content
        </Button>
      </div>

      {/* ── Stats ── */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { label: "Total Content", value: stats.total,     icon: "📄", color: "text-[var(--color-text)]"  },
          { label: "Published",     value: stats.published, icon: "✅", color: "text-emerald-500"           },
          { label: "Drafts",        value: stats.draft,     icon: "✏️", color: "text-amber-500"             },
          { label: "Pinned",        value: stats.pinned,    icon: "📌", color: "text-blue-500"              },
        ].map((s, i) => (
          <div key={i} className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-sm flex items-center gap-3">
            <span className="text-2xl">{s.icon}</span>
            <div>
              <p className={`text-2xl font-extrabold tracking-tight ${s.color}`}>{s.value}</p>
              <p className="text-[10px] text-[var(--color-text-muted)] uppercase font-bold tracking-wide">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Filters ── */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        {/* Type tabs */}
        <div className="flex gap-1 flex-wrap border border-[var(--color-border)] bg-[var(--color-surface)] rounded-xl p-1">
          {(["all", "announcement", "notification", "post", "event", "system_message", "contribution_update", "archived"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setTabType(tab)}
              className={`px-2.5 py-1.5 rounded-lg text-[10px] font-bold transition-all capitalize whitespace-nowrap ${
                tabType === tab
                  ? "bg-[var(--color-gold)] text-navy-950"
                  : "text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
              }`}
            >
              {tab === "all" ? "All" : tab === "archived" ? "🗄 Archived" : `${TYPE_META[tab as ContentType].emoji} ${TYPE_META[tab as ContentType].label}`}
            </button>
          ))}
        </div>
        <div className="w-full sm:w-56 shrink-0">
          <Input
            type="text"
            placeholder="Search content..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* ── Content Table ── */}
      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] overflow-hidden shadow-sm">
        <div className="p-4 border-b border-[var(--color-border)] flex items-center justify-between">
          <h3 className="font-bold text-[var(--color-text)] text-sm">
            Content Library
            <span className="ml-2 text-[var(--color-text-muted)] font-normal">
              ({filtered.length} {filtered.length === 1 ? "item" : "items"})
            </span>
          </h3>
          <div className="flex gap-1.5">
            {(["all", "published", "draft", "scheduled"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setTabStatus(s)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all capitalize ${
                  tabStatus === s
                    ? "bg-[var(--color-gold)] text-navy-950"
                    : "text-[var(--color-text-muted)] hover:text-[var(--color-text)] bg-white/5"
                }`}
              >
                {s === "all" ? "All Status" : s}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="py-16 text-center">
            <div className="text-3xl animate-pulse mb-2">⏳</div>
            <p className="text-sm text-[var(--color-text-muted)]">Loading content...</p>
          </div>
        ) : (
          <div className="divide-y divide-[var(--color-border)]">
            {filtered.map((item) => {
              const meta = TYPE_META[item.type] ?? { emoji: "📄", label: item.type, color: "" };
              const isArchived = item.status === "archived";
              return (
                <div
                  key={item.id}
                  className={`p-4 flex flex-col lg:flex-row lg:items-center gap-4 transition-colors ${isArchived ? "opacity-50" : "hover:bg-white/2"}`}
                >
                  {/* Pin indicator */}
                  {item.isPinned && (
                    <span className="hidden lg:block text-sm" title="Pinned">📌</span>
                  )}

                  {/* Content info */}
                  <div className="flex-1 min-w-0 flex gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-lg shrink-0 mt-0.5">
                      {meta.emoji}
                    </div>
                    <div className="min-w-0">
                      {/* Badges row */}
                      <div className="flex flex-wrap items-center gap-1.5 mb-1">
                        <span className={`text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded border ${meta.color}`}>
                          {meta.label}
                        </span>
                        <span className={`text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded ${PRIORITY_PILL[item.priority]}`}>
                          {item.priority}
                        </span>
                        <span className={`text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded ${STATUS_PILL[item.status]}`}>
                          {item.status}
                        </span>
                        {item.isPinned && (
                          <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/25">
                            pinned
                          </span>
                        )}
                      </div>
                      {/* Title */}
                      <h4 className="text-sm font-bold text-[var(--color-text)] leading-snug line-clamp-1">
                        {item.title}
                      </h4>
                      {/* Body preview */}
                      <p className="text-xs text-[var(--color-text-muted)] line-clamp-1 mt-0.5 leading-relaxed">
                        {item.body}
                      </p>
                      {/* Meta row */}
                      <div className="flex flex-wrap items-center gap-1.5 mt-1.5 text-[10px] text-[var(--color-text-subtle)]">
                        <span>{targetLabel(item)}</span>
                        <span>•</span>
                        <span>{formatDate(item.publishDate)}</span>
                        {item.auditLog.length > 1 && (
                          <>
                            <span>•</span>
                            <button
                              onClick={() => setAuditItem(item)}
                              className="text-gold-500 hover:underline font-semibold"
                            >
                              {item.auditLog.length} edits
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Action buttons */}
                  {!isArchived && (
                    <div className="flex items-center gap-1.5 shrink-0 flex-wrap">
                      {/* Pin/Unpin */}
                      <button
                        onClick={() => handleTogglePin(item)}
                        title={item.isPinned ? "Unpin" : "Pin"}
                        className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 text-[var(--color-text-muted)] hover:text-blue-400 hover:border-blue-400/40 flex items-center justify-center text-sm transition-colors"
                      >
                        📌
                      </button>
                      {/* Publish toggle */}
                      <button
                        onClick={() => handleToggleStatus(item)}
                        className={`px-2.5 py-1 rounded text-[10px] font-bold border transition-colors ${
                          item.status === "published"
                            ? "bg-amber-500/10 text-amber-500 border-amber-500/25 hover:bg-amber-500 hover:text-white"
                            : "bg-emerald-500/10 text-emerald-500 border-emerald-500/25 hover:bg-emerald-500 hover:text-white"
                        }`}
                      >
                        {item.status === "published" ? "Unpublish" : "Publish"}
                      </button>
                      {/* Edit */}
                      <button
                        onClick={() => openEdit(item)}
                        className="px-2.5 py-1 rounded bg-[var(--color-gold)]/10 text-[var(--color-gold)] border border-[var(--color-gold)]/25 hover:bg-[var(--color-gold)] hover:text-navy-950 text-[10px] font-bold transition-colors"
                      >
                        Edit
                      </button>
                      {/* Archive */}
                      <button
                        onClick={() => handleArchive(item)}
                        className="px-2.5 py-1 rounded bg-red-500/10 text-red-500 border border-red-500/25 hover:bg-red-500 hover:text-white text-[10px] font-bold transition-colors"
                      >
                        Archive
                      </button>
                    </div>
                  )}
                </div>
              );
            })}

            {filtered.length === 0 && !loading && (
              <div className="py-16 text-center">
                <div className="text-4xl mb-3 opacity-30">📭</div>
                <p className="text-sm font-bold text-[var(--color-text-muted)]">
                  {search ? "No content matched your search." : tabType === "archived" ? "No archived content." : "No content yet. Create your first item!"}
                </p>
                {!search && tabType === "all" && (
                  <button
                    onClick={openCreate}
                    className="mt-3 text-xs text-gold-500 hover:underline font-semibold"
                  >
                    ✚ Create content →
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* ── Content Type Reference ── */}
      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
        <h3 className="font-bold text-[var(--color-text)] text-sm mb-4 flex items-center gap-2">
          📚 Content Type Reference
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {(Object.entries(TYPE_META) as [ContentType, typeof TYPE_META[ContentType]][]).map(([key, m]) => (
            <div key={key} className="flex items-start gap-2.5 p-3 rounded-xl bg-white/3 border border-white/5">
              <span className="text-xl mt-0.5 shrink-0">{m.emoji}</span>
              <div>
                <p className="text-xs font-bold text-[var(--color-text)]">{m.label}</p>
                <p className="text-[10px] text-[var(--color-text-muted)] mt-0.5 leading-relaxed">
                  {key === "announcement"        && "Official church-wide notices and updates"}
                  {key === "notification"        && "Push alerts to specific groups or all"}
                  {key === "post"                && "Feed-style updates and news posts"}
                  {key === "event"               && "Event programme updates and reminders"}
                  {key === "system_message"      && "Platform and system-level messages"}
                  {key === "contribution_update" && "Dues, ledger, and anniversary alerts"}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ══════════ Create / Edit Modal ══════════ */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={closeForm} />
          <div className="relative z-10 w-full max-w-lg bg-[var(--color-surface)] border border-[var(--color-border)] rounded-3xl shadow-2xl flex flex-col animate-scale-in overflow-y-auto max-h-[92dvh]">
            {/* Modal header */}
            <div className="sticky top-0 bg-[var(--color-surface)] border-b border-[var(--color-border)] px-6 pt-5 pb-4 z-10 rounded-t-3xl">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-[var(--color-text)] text-lg">
                    {editItem ? "Edit Content" : "Create New Content"}
                  </h3>
                  <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
                    {editItem
                      ? "Update details and save changes."
                      : "Fill in details and publish or save as draft."}
                  </p>
                </div>
                <button
                  onClick={closeForm}
                  className="w-8 h-8 rounded-full bg-white/5 border border-white/10 text-[var(--color-text-muted)] hover:text-white hover:bg-white/10 flex items-center justify-center font-bold text-sm transition-colors"
                >
                  ✕
                </button>
              </div>
            </div>

            <form onSubmit={handleSave} className="px-6 pb-6 pt-4 space-y-4">

              {/* Content Type picker */}
              <div>
                <label className="block text-[10px] font-bold text-[var(--color-text-muted)] uppercase mb-2">
                  Content Type *
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(Object.entries(TYPE_META) as [ContentType, typeof TYPE_META[ContentType]][]).map(([key, m]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, type: key }))}
                      className={`flex flex-col items-center gap-1 p-2.5 rounded-xl border text-center transition-all ${
                        form.type === key
                          ? "border-gold-500 bg-gold-500/10 text-gold-500"
                          : "border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-white/20"
                      }`}
                    >
                      <span className="text-xl">{m.emoji}</span>
                      <span className="text-[9px] font-bold leading-tight">{m.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Title */}
              <div>
                <label className="block text-[10px] font-bold text-[var(--color-text-muted)] uppercase mb-1">
                  Title *
                </label>
                <Input
                  type="text"
                  placeholder="Descriptive title for this content..."
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  required
                />
              </div>

              {/* Body */}
              <div>
                <label className="block text-[10px] font-bold text-[var(--color-text-muted)] uppercase mb-1">
                  Body / Description *
                </label>
                <textarea
                  placeholder="Full message, announcement, or description..."
                  value={form.body}
                  onChange={(e) => setForm((f) => ({ ...f, body: e.target.value }))}
                  required
                  rows={5}
                  className="w-full p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] text-sm font-medium outline-none focus:border-gold-500 transition-colors placeholder:text-[var(--input-placeholder)] resize-none"
                />
              </div>

              {/* Media URL */}
              <div>
                <label className="block text-[10px] font-bold text-[var(--color-text-muted)] uppercase mb-1">
                  Media URL <span className="normal-case font-normal">(image/video, optional)</span>
                </label>
                <Input
                  type="url"
                  placeholder="https://example.com/image.jpg"
                  value={form.mediaUrl}
                  onChange={(e) => setForm((f) => ({ ...f, mediaUrl: e.target.value }))}
                />
              </div>

              {/* Targeting */}
              <div>
                <label className="block text-[10px] font-bold text-[var(--color-text-muted)] uppercase mb-1.5">
                  Target Audience *
                </label>
                <div className="flex gap-2 mb-2">
                  {(["all", "role", "user"] as TargetType[]).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, targetType: t }))}
                      className={`flex-1 py-1.5 rounded-xl border text-[10px] font-bold capitalize transition-all ${
                        form.targetType === t
                          ? "border-gold-500 bg-gold-500/15 text-gold-500"
                          : "border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-white/20"
                      }`}
                    >
                      {t === "all" ? "🌐 All" : t === "role" ? "👥 Group" : "👤 User"}
                    </button>
                  ))}
                </div>

                {form.targetType === "role" && (
                  <select
                    value={form.targetRole}
                    onChange={(e) => setForm((f) => ({ ...f, targetRole: e.target.value }))}
                    className="w-full h-10 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] text-sm font-semibold outline-none focus:border-gold-500 transition-colors"
                  >
                    {TARGET_OPTS.filter((o) => o.value !== "all").map((o) => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                )}

                {form.targetType === "user" && (
                  <Input
                    type="text"
                    placeholder="Enter member User ID (e.g. u1, u2...)"
                    value={form.targetUserId}
                    onChange={(e) => setForm((f) => ({ ...f, targetUserId: e.target.value }))}
                  />
                )}
              </div>

              {/* Priority & Status */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-[var(--color-text-muted)] uppercase mb-1">
                    Priority
                  </label>
                  <select
                    value={form.priority}
                    onChange={(e) => setForm((f) => ({ ...f, priority: e.target.value as ContentPriority }))}
                    className="w-full h-10 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] text-sm font-semibold outline-none focus:border-gold-500 transition-colors"
                  >
                    <option value="urgent">🚨 Urgent</option>
                    <option value="high">⚡ High</option>
                    <option value="normal">📋 Normal</option>
                    <option value="low">💬 Low</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-[var(--color-text-muted)] uppercase mb-1">
                    Status
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm((f) => ({ ...f, status: e.target.value as ContentStatus }))}
                    className="w-full h-10 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] text-sm font-semibold outline-none focus:border-gold-500 transition-colors"
                  >
                    <option value="published">✅ Publish Now</option>
                    <option value="draft">✏️ Save as Draft</option>
                    <option value="scheduled">📅 Schedule</option>
                  </select>
                </div>
              </div>

              {/* Scheduled date */}
              {form.status === "scheduled" && (
                <div>
                  <label className="block text-[10px] font-bold text-[var(--color-text-muted)] uppercase mb-1">
                    Schedule For *
                  </label>
                  <Input
                    type="datetime-local"
                    value={form.scheduledFor}
                    onChange={(e) => setForm((f) => ({ ...f, scheduledFor: e.target.value }))}
                    required
                  />
                </div>
              )}

              {/* Pin toggle */}
              <label className="flex items-center gap-3 cursor-pointer p-3 rounded-xl border border-[var(--color-border)] hover:border-gold-500/40 transition-colors">
                <div
                  onClick={() => setForm((f) => ({ ...f, isPinned: !f.isPinned }))}
                  className={`w-10 h-5 rounded-full relative transition-colors ${
                    form.isPinned ? "bg-gold-500" : "bg-white/10"
                  }`}
                >
                  <div
                    className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all ${
                      form.isPinned ? "left-5" : "left-0.5"
                    }`}
                  />
                </div>
                <div>
                  <p className="text-xs font-bold text-[var(--color-text)]">
                    📌 Pin this content
                  </p>
                  <p className="text-[10px] text-[var(--color-text-muted)]">
                    Pinned items always appear at the top of feeds
                  </p>
                </div>
              </label>

              {/* Action buttons */}
              <div className="flex gap-3 pt-1">
                <button type="button" onClick={closeForm} className="btn btn-outline btn-md flex-1">
                  Cancel
                </button>
                <Button type="submit" variant="primary" fullWidth disabled={saving}>
                  {saving
                    ? "Saving..."
                    : editItem
                    ? "✓ Update Content"
                    : form.status === "published"
                    ? "🚀 Publish & Notify"
                    : form.status === "scheduled"
                    ? "📅 Schedule"
                    : "💾 Save Draft"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ══════════ Audit Log Modal ══════════ */}
      {auditItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setAuditItem(null)} />
          <div className="relative z-10 w-full max-w-md bg-[var(--color-surface)] border border-[var(--color-border)] rounded-3xl shadow-2xl p-6 animate-scale-in">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-[var(--color-text)]">📋 Audit Log</h3>
              <button
                onClick={() => setAuditItem(null)}
                className="text-[var(--color-text-muted)] hover:text-white text-sm"
              >
                ✕ Close
              </button>
            </div>
            <p className="text-xs text-[var(--color-text-muted)] mb-4 font-semibold line-clamp-1">
              {auditItem.title}
            </p>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {[...auditItem.auditLog].reverse().map((entry, i) => (
                <div key={i} className="flex items-center gap-3 p-2.5 rounded-xl bg-white/5 border border-white/5">
                  <div className={`w-2 h-2 rounded-full shrink-0 ${
                    entry.action === "created" ? "bg-emerald-500" :
                    entry.action === "archived" ? "bg-red-500" : "bg-amber-500"
                  }`} />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[var(--color-text)] capitalize">{entry.action}</p>
                    <p className="text-[10px] text-[var(--color-text-muted)]">
                      {new Date(entry.at).toLocaleString("en-GB")} by {entry.by}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
