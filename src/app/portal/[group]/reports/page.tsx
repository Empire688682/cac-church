"use client";
import React, { useState } from "react";
import type { PortalRole } from "@/config/site";
import { portalConfig, contributionTypes } from "@/config/site";
import { monthlyContributions, weeklyAttendance, groupContributions } from "@/lib/mock/data";
import { formatNaira, formatNGNCompact } from "@/lib/utils/currency";
import Chart from "@/components/ui/Chart";

interface PageProps {
  params: Promise<{ group: string }>;
}

export default function ReportsPage({ params }: PageProps) {
  const resolvedParams = React.use(params);
  const role = resolvedParams.group as PortalRole;

  const [activeReport, setActiveReport] = useState<"finance" | "attendance">("finance");

  // Chart data formatting
  const financeChartData = monthlyContributions.map((m) => ({
    label: m.month,
    value: m.amount * 10, // Simulated total aggregate
  }));

  const attendanceChartData = weeklyAttendance.map((w) => ({
    label: w.week,
    value: w.percentage,
  }));

  return (
    <div className="flex flex-col gap-6 animate-fade-in-up">
      {/* Header & Toggle */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[var(--color-text)]">Reports & Analytics</h1>
          <p className="text-xs text-[var(--color-text-muted)]">Analyze fellowship financial health, attendance trends, and departmental growth records.</p>
        </div>

        {/* Toggle Report Type */}
        <div className="flex bg-white/5 border border-white/10 rounded-xl p-1 shrink-0 w-fit">
          <button
            onClick={() => setActiveReport("finance")}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeReport === "finance"
                ? "bg-gold-500 text-navy-950 font-extrabold"
                : "text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
            }`}
          >
            💳 Financial Analytics
          </button>
          <button
            onClick={() => setActiveReport("attendance")}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeReport === "attendance"
                ? "bg-gold-500 text-navy-950 font-extrabold"
                : "text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
            }`}
          >
            📈 Attendance Trends
          </button>
        </div>
      </div>

      {/* Main Analysis Chart Container */}
      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-[var(--color-text)]">
              {activeReport === "finance" ? "Aggregated Church Givings YTD" : "Weekly Fellowship Attendance Rate"}
            </h3>
            <p className="text-xs text-[var(--color-text-muted)]">
              {activeReport === "finance" ? "Full analysis of Tithes, Offerings, and Dues" : "Attendance tracking over 12 consecutive weeks"}
            </p>
          </div>
          <span className="text-xs font-bold px-2.5 py-1 rounded bg-gold-500/10 text-gold-500">
            Simulated Real-Time
          </span>
        </div>

        {activeReport === "finance" ? (
          <Chart
            data={financeChartData}
            type="bar"
            color="gold"
            valueFormatter={(val) => formatNGNCompact(val)}
          />
        ) : (
          <Chart
            data={attendanceChartData}
            type="line"
            color="navy"
            valueFormatter={(val) => `${val}%`}
          />
        )}
      </div>

      {/* Group Metrics Grid Summary */}
      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 flex flex-col gap-4 overflow-hidden">
        <div>
          <h3 className="font-bold text-[var(--color-text)]">Departmental Summary Report</h3>
          <p className="text-xs text-[var(--color-text-muted)]">Key performance indicators across all church fellowship departments.</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] text-xs text-[var(--color-text-subtle)] uppercase">
                <th className="py-2.5 font-bold">Department</th>
                <th className="py-2.5 font-bold text-center">Total Members</th>
                <th className="py-2.5 font-bold text-right">This Month Giving</th>
                <th className="py-2.5 font-bold text-right">Total Giving YTD</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {Object.entries(groupContributions).map(([groupKey, data]) => {
                const cfg = portalConfig[groupKey as PortalRole];
                if (!cfg) return null;
                return (
                  <tr key={groupKey} className="hover:bg-white/5 transition-colors">
                    <td className="py-3 flex items-center gap-2">
                      <span className="text-lg">{cfg.emoji}</span>
                      <span className="font-bold text-[var(--color-text)]">{cfg.label}</span>
                    </td>
                    <td className="py-3 text-center font-bold text-[var(--color-text)]">{data.members}</td>
                    <td className="py-3 font-bold text-emerald-500 text-right">{formatNaira(data.thisMonth)}</td>
                    <td className="py-3 font-bold text-gold-500 text-right">{formatNaira(data.total)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
