"use client";
import React, { useState, useEffect } from "react";
import type { PortalRole } from "@/config/site";
import { mockDocuments } from "@/lib/mock/data";
import type { Document } from "@/types";
import Input from "@/components/ui/Input";

interface PageProps {
  params: Promise<{ group: string }>;
}

export default function DocumentsPage({ params }: PageProps) {
  const resolvedParams = React.use(params);
  const role = resolvedParams.group as PortalRole;

  const [documents, setDocuments] = useState<Document[]>([]);
  const [search, setSearch] = useState("");
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  useEffect(() => {
    // Filter documents targeting this group or "all"
    const list = mockDocuments.filter(
      (d) => d.targetGroups === "all" || (Array.isArray(d.targetGroups) && d.targetGroups.includes(role))
    );
    setDocuments(list);
  }, [role]);

  const handleDownload = (doc: Document) => {
    setDownloadingId(doc.id);

    setTimeout(() => {
      setDownloadingId(null);
      alert(`Success! "${doc.title}.${doc.fileType}" downloaded successfully.`);
    }, 1200);
  };

  const filtered = documents.filter(
    (d) =>
      d.title.toLowerCase().includes(search.toLowerCase()) ||
      d.category.toLowerCase().includes(search.toLowerCase()) ||
      d.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6 animate-fade-in-up">
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[var(--color-text)]">Documents & Resources</h1>
          <p className="text-xs text-[var(--color-text-muted)]">Download official church constitutions, forms, reports, and monthly bulletins.</p>
        </div>
        <div className="w-full md:w-64">
          <Input
            type="text"
            placeholder="Search documents..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filtered.map((doc) => (
          <div
            key={doc.id}
            className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-sm hover:shadow-md transition-all flex flex-col gap-4 group"
          >
            {/* File type preview container */}
            <div className="rounded-xl h-28 bg-white/5 border border-white/5 flex items-center justify-center relative shrink-0">
              <span className="text-3xl select-none">
                {doc.fileType === "pdf" ? "📕" : doc.fileType === "xlsx" ? "📗" : "📘"}
              </span>
              <span className="absolute bottom-2 left-2 text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-black/40 text-white border border-white/15">
                {doc.fileType}
              </span>
              <span className="absolute bottom-2 right-2 text-[9px] font-bold text-white/50">
                {doc.fileSize}
              </span>
            </div>

            <div className="flex-1 flex flex-col gap-1">
              <span className="inline-block text-[9px] font-extrabold uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-500 border border-amber-500/25 w-fit">
                {doc.category}
              </span>
              <h3 className="font-bold text-sm text-[var(--color-text)] leading-snug line-clamp-1 group-hover:text-gold-500 transition-colors mt-1">
                {doc.title}
              </h3>
              <p className="text-xs text-[var(--color-text-muted)] leading-relaxed line-clamp-2 mt-0.5 flex-1">
                {doc.description}
              </p>
            </div>

            <button
              onClick={() => handleDownload(doc)}
              disabled={downloadingId !== null}
              className="w-full py-2 bg-white text-navy-950 hover:bg-gold-100 disabled:bg-white/20 disabled:text-white/40 border border-transparent font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors"
            >
              {downloadingId === doc.id ? (
                <>
                  <span className="animate-spin text-xs">⏳</span> Downloading...
                </>
              ) : (
                <>📥 Download File</>
              )}
            </button>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full py-12 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] text-center text-xs text-[var(--color-text-muted)]">
            No documents matched your search query.
          </div>
        )}
      </div>
    </div>
  );
}
