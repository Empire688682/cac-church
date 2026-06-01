"use client";
import React, { useState, useEffect } from "react";
import type { PortalRole } from "@/config/site";
import { portalConfig, contributionTypes } from "@/config/site";
import { mockContributions, getDashboardStats, getMockUserByRole } from "@/lib/mock/data";
import { formatNaira, generateRef } from "@/lib/utils/currency";
import { formatDate } from "@/lib/utils/date";
import type { Contribution } from "@/types";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import ReceiptModal from "@/components/ui/ReceiptModal";

interface PageProps {
  params: Promise<{ group: string }>;
}

export default function ContributionsPage({ params }: PageProps) {
  const resolvedParams = React.use(params);
  const role = resolvedParams.group as PortalRole;

  const [contributions, setContributions] = useState<Contribution[]>([]);
  const [selectedContribution, setSelectedContribution] = useState<Contribution | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  // Form states
  const [amount, setAmount] = useState("");
  const [contribType, setContribType] = useState<keyof typeof contributionTypes>("tithe");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);

  const user = getMockUserByRole(role);
  const stats = getDashboardStats(role);

  useEffect(() => {
    // Load contributions for this group
    const list = mockContributions.filter((c) => c.group === role);
    setContributions(list);
  }, [role]);

  const handleContribute = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) return;

    setLoading(true);

    setTimeout(() => {
      const newContrib: Contribution = {
        id: `c-new-${Date.now()}`,
        userId: user.id,
        userName: user.name,
        type: contribType,
        typeLabel: contributionTypes[contribType].label,
        amount: parsedAmount,
        date: new Date().toISOString().split("T")[0],
        reference: generateRef(),
        notes: notes || undefined,
        verified: true,
        group: role,
      };

      setContributions((prev) => [newContrib, ...prev]);
      setSelectedContribution(newContrib);
      setModalOpen(true);
      
      // Reset form
      setAmount("");
      setNotes("");
      setLoading(false);
    }, 800);
  };

  const handleOpenReceipt = (c: Contribution) => {
    setSelectedContribution(c);
    setModalOpen(true);
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in-up">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-[var(--color-text)]">Contributions</h1>
        <p className="text-xs text-[var(--color-text-muted)]">Track, view, and manage your givings, tithes, and special offerings.</p>
      </div>

      {/* Stats Summary Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: "Fellowship Fund YTD", value: formatNaira(stats.totalContributed), color: "text-emerald-500", labelColor: "bg-emerald-500/10 text-emerald-500" },
          { label: "My Giving This Month", value: formatNaira(stats.thisMonthContribution), color: "text-amber-500", labelColor: "bg-amber-500/10 text-amber-500" },
          { label: "Financial Transparency Rate", value: "100% Fully Verified", color: "text-blue-500", labelColor: "bg-blue-500/10 text-blue-500" },
        ].map((item, i) => (
          <div key={i} className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-sm">
            <span className={`inline-block text-[10px] font-bold uppercase px-2 py-0.5 rounded ${item.labelColor} mb-2`}>
              {item.label}
            </span>
            <p className={`text-2xl font-extrabold tracking-tight ${item.color}`}>{item.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Give Form */}
        <div className="lg:col-span-1 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 h-fit flex flex-col gap-4">
          <div>
            <h3 className="font-bold text-[var(--color-text)]">Make Contribution</h3>
            <p className="text-xs text-[var(--color-text-muted)]">Simulate a payment to generate an instant printable receipt</p>
          </div>

          <form onSubmit={handleContribute} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[var(--color-text-muted)] uppercase mb-1">
                Contribution Type
              </label>
              <select
                value={contribType}
                onChange={(e) => setContribType(e.target.value as keyof typeof contributionTypes)}
                className="w-full h-10 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] text-sm font-semibold outline-none focus:border-gold-500 transition-colors"
              >
                {Object.entries(contributionTypes).map(([key, val]) => (
                  <option key={key} value={key} className="bg-[var(--color-surface)]">
                    {val.icon} {val.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[var(--color-text-muted)] uppercase mb-1">
                Amount (₦)
              </label>
              <Input
                type="number"
                placeholder="Enter amount, e.g. 5000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
                min="100"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[var(--color-text-muted)] uppercase mb-1">
                Notes (Optional)
              </label>
              <Input
                type="text"
                placeholder="e.g. May 2026 Tithe"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <Button type="submit" variant="primary" fullWidth disabled={loading}>
              {loading ? "Processing Simulated Pay..." : "🎁 Give Now & Print Receipt"}
            </Button>
          </form>
        </div>

        {/* Ledger Table */}
        <div className="lg:col-span-2 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 flex flex-col gap-4 overflow-hidden">
          <div>
            <h3 className="font-bold text-[var(--color-text)]">Giving Ledger</h3>
            <p className="text-xs text-[var(--color-text-muted)]">Official history of all contributions made by this department.</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)] text-xs text-[var(--color-text-subtle)] uppercase">
                  <th className="py-2.5 font-bold">Ref ID</th>
                  <th className="py-2.5 font-bold">Category</th>
                  <th className="py-2.5 font-bold">Date</th>
                  <th className="py-2.5 font-bold text-right">Amount</th>
                  <th className="py-2.5 font-bold text-center">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {contributions.map((c) => (
                  <tr key={c.id} className="hover:bg-white/5 transition-colors group">
                    <td className="py-3 font-semibold text-[var(--color-text-subtle)] font-mono">{c.reference.split("-")[2] || c.reference}</td>
                    <td className="py-3 font-bold text-[var(--color-text)]">{c.typeLabel}</td>
                    <td className="py-3 text-xs text-[var(--color-text-muted)]">{formatDate(c.date)}</td>
                    <td className="py-3 font-bold text-emerald-500 text-right">{formatNaira(c.amount)}</td>
                    <td className="py-3 text-center">
                      <button
                        onClick={() => handleOpenReceipt(c)}
                        className="px-3 py-1 rounded bg-gold-500/10 text-gold-500 border border-gold-500/25 text-xs font-bold hover:bg-gold-500 hover:text-navy-950 transition-colors"
                      >
                        Receipt 🖨️
                      </button>
                    </td>
                  </tr>
                ))}
                {contributions.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-xs text-[var(--color-text-muted)]">
                      No contributions recorded yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Printable Receipt Modal */}
      <ReceiptModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        contribution={selectedContribution}
      />
    </div>
  );
}
