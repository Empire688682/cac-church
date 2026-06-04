"use client";
import Chart from "@/components/ui/Chart";
import { formatNGNCompact } from "@/lib/utils/currency";

interface DataPoint {
  label: string;
  value: number;
}

interface DashboardChartsProps {
  contributionData: DataPoint[];
  attendanceData: DataPoint[];
  roleColor: string;
  /** When true, only renders the attendance chart (for the sidebar card) */
  attendanceOnly?: boolean;
}

export default function DashboardCharts({
  contributionData,
  attendanceData,
  roleColor,
  attendanceOnly = false,
}: DashboardChartsProps) {
  if (attendanceOnly || contributionData.length === 0) {
    return (
      <Chart
        data={attendanceData}
        type="area"
        color="navy"
        valueFormatter={(val) => `${val}%`}
        height={140}
      />
    );
  }

  return (
    <Chart
      data={contributionData}
      type="bar"
      color="gold"
      roleColor={roleColor}
      valueFormatter={(val) => formatNGNCompact(val)}
    />
  );
}
