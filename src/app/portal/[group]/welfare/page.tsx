"use client";
import React, { useState, useEffect } from "react";
import type { PortalRole } from "@/config/site";
import { welfareCategories } from "@/config/site";
import { mockWelfareRequests, mockWelfareFund, getMockUserByRole } from "@/lib/mock/data";
import { formatNaira } from "@/lib/utils/currency";
import { formatDate } from "@/lib/utils/date";
import type { WelfareRequest } from "@/types";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

interface PageProps {
  params: Promise<{ group: string }>;
}

export default function WelfarePage({ params }: PageProps) {
  const resolvedParams = React.use(params);
  const role = resolvedParams.group as PortalRole;

  const [requests, setRequests] = useState<WelfareRequest[]>([]);
  const [category, setCategory] = useState<string>(welfareCategories[0]);
  const [amount, setAmount] = useState("");
  const [desc, setDesc] = useState("");
  const [loading, setLoading] = useState(false);

  const user = getMockUserByRole(role);

  useEffect(() => {
    // Filter welfare requests for this group
    const list = mockWelfareRequests.filter((r) => r.group === role);
    setRequests(list);
  }, [role]);

  const handleSubmitRequest = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) return;

    setLoading(true);

    setTimeout(() => {
      const newReq: WelfareRequest = {
        id: `w-new-${Date.now()}`,
        userId: user.id,
        userName: user.name,
        category,
        amount: parsedAmount,
        description: desc,
        status: "pending",
        submittedAt: new Date().toISOString(),
        group: role,
      };

      setRequests((prev) => [newReq, ...prev]);
      setAmount("");
      setDesc("");
      setLoading(false);
      alert("Success! Welfare assistance request has been submitted to the board for review.");
    }, 1000);
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in-up">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-[var(--color-text)]">Welfare Assistance</h1>
        <p className="text-xs text-[var(--color-text-muted)]">Apply for financial support or view the transparency history of your department's welfare fund.</p>
      </div>

      {/* Welfare Fund metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: "Welfare Fund Balance", value: formatNaira(mockWelfareFund.balance), color: "text-emerald-500", desc: "Available for disbursements" },
          { label: "Total Disbursed YTD", value: formatNaira(mockWelfareFund.totalDisbursed), color: "text-blue-500", desc: "Total community support given" },
          { label: "Pending Claims Review", value: `${mockWelfareFund.pendingRequests} Active`, color: "text-amber-500", desc: "Under review by the board" },
        ].map((item, i) => (
          <div key={i} className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-sm">
            <span className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider block">
              {item.label}
            </span>
            <p className={`text-2xl font-extrabold tracking-tight mt-1 ${item.color}`}>{item.value}</p>
            <p className="text-[10px] text-[var(--color-text-subtle)] mt-1">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Application Form */}
        <div className="lg:col-span-1 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 h-fit flex flex-col gap-4">
          <div>
            <h3 className="font-bold text-[var(--color-text)]">Apply for Support</h3>
            <p className="text-xs text-[var(--color-text-muted)]">Submit a private request to the leadership board.</p>
          </div>

          <form onSubmit={handleSubmitRequest} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[var(--color-text-muted)] uppercase mb-1">
                Welfare Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full h-10 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] text-sm font-semibold outline-none focus:border-gold-500 transition-colors"
              >
                {welfareCategories.map((cat) => (
                  <option key={cat} value={cat} className="bg-[var(--color-surface)]">
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[var(--color-text-muted)] uppercase mb-1">
                Requested Amount (₦)
              </label>
              <Input
                type="number"
                placeholder="Enter amount, e.g. 20000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
                min="1000"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[var(--color-text-muted)] uppercase mb-1">
                Detailed Explanation
              </label>
              <textarea
                placeholder="Briefly describe the need..."
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                required
                rows={4}
                className="w-full p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] text-sm font-semibold outline-none focus:border-gold-500 transition-colors placeholder:text-white/20"
              />
            </div>

            <Button type="submit" variant="primary" fullWidth disabled={loading}>
              {loading ? "Submitting request..." : "Submit Private Request"}
            </Button>
          </form>
        </div>

        {/* Requests status table */}
        <div className="lg:col-span-2 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 flex flex-col gap-4 overflow-hidden">
          <div>
            <h3 className="font-bold text-[var(--color-text)]">My Request History</h3>
            <p className="text-xs text-[var(--color-text-muted)]">Track review status, disbursement notifications, and admin notes.</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)] text-xs text-[var(--color-text-subtle)] uppercase">
                  <th className="py-2.5 font-bold">Category</th>
                  <th className="py-2.5 font-bold">Date Submitted</th>
                  <th className="py-2.5 font-bold text-right">Amount</th>
                  <th className="py-2.5 font-bold text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {requests.map((r) => (
                  <tr key={r.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-3">
                      <p className="font-bold text-[var(--color-text)]">{r.category}</p>
                      <p className="text-[10px] text-[var(--color-text-muted)] line-clamp-1 mt-0.5">{r.description}</p>
                    </td>
                    <td className="py-3 text-xs text-[var(--color-text-subtle)]">{formatDate(r.submittedAt)}</td>
                    <td className="py-3 font-bold text-gold-500 text-right">{formatNaira(r.amount)}</td>
                    <td className="py-3 text-center">
                      <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded ${
                        r.status === "disbursed"
                          ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/25"
                          : r.status === "approved"
                          ? "bg-blue-500/10 text-blue-500 border border-blue-500/25"
                          : r.status === "rejected"
                          ? "bg-red-500/10 text-red-500 border border-red-500/25"
                          : "bg-amber-500/10 text-amber-500 border border-amber-500/25"
                      }`}>
                        {r.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {requests.length === 0 && (
                  <tr>
                    <td colSpan={4} className="py-6 text-center text-xs text-[var(--color-text-muted)]">
                      No welfare requests submitted yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
