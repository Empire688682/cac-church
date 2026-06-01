"use client";
import React, { useState, useEffect } from "react";
import type { PortalRole } from "@/config/site";
import { mockUsers } from "@/lib/mock/data";
import type { User } from "@/types";
import Input from "@/components/ui/Input";
import Avatar from "@/components/ui/Avatar";
import Badge from "@/components/ui/Badge";

interface PageProps {
  params: Promise<{ group: string }>;
}

export default function MembersPage({ params }: PageProps) {
  const resolvedParams = React.use(params);
  const role = resolvedParams.group as PortalRole;

  const [members, setMembers] = useState<User[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setMembers(mockUsers);
  }, []);

  const filtered = members.filter(
    (m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.email.toLowerCase().includes(search.toLowerCase()) ||
      m.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6 animate-fade-in-up">
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[var(--color-text)]">Fellowship Directory</h1>
          <p className="text-xs text-[var(--color-text-muted)]">Oversee and search all registered church members, fellowship roles, and statistics.</p>
        </div>
        <div className="w-full md:w-64">
          <Input
            type="text"
            placeholder="Search members..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Members Directory Table */}
      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 flex flex-col gap-4 overflow-hidden">
        <div>
          <h3 className="font-bold text-[var(--color-text)]">Active Congregation Registry</h3>
          <p className="text-xs text-[var(--color-text-muted)]">Showing active members registered in various departments.</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] text-xs text-[var(--color-text-subtle)] uppercase">
                <th className="py-2.5 font-bold">Member</th>
                <th className="py-2.5 font-bold">Primary Email</th>
                <th className="py-2.5 font-bold">Department</th>
                <th className="py-2.5 font-bold text-center">Attendance</th>
                <th className="py-2.5 font-bold text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.map((m) => (
                <tr key={m.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-3 flex items-center gap-3">
                    <Avatar name={m.name} role={m.role} size="sm" />
                    <div className="min-w-0">
                      <p className="font-bold text-[var(--color-text)] leading-tight truncate">{m.name}</p>
                      <p className="text-[10px] text-[var(--color-text-muted)] truncate mt-0.5">Member since {new Date(m.memberSince).getFullYear()}</p>
                    </div>
                  </td>
                  <td className="py-3 text-xs text-[var(--color-text-subtle)] font-mono">{m.email}</td>
                  <td className="py-3">
                    <span className="capitalize text-xs font-bold text-[var(--color-text)]">{m.role}</span>
                  </td>
                  <td className="py-3 text-center font-bold text-gold-500 font-mono">
                    {m.attendanceRate}%
                  </td>
                  <td className="py-3 text-center">
                    <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded ${
                      m.isActive
                        ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/25"
                        : "bg-red-500/10 text-red-500 border border-red-500/25"
                    }`}>
                      {m.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-6 text-center text-xs text-[var(--color-text-muted)]">
                    No congregation records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
