"use client";
import React, { useState } from "react";
import { cn } from "@/lib/utils/cn";

interface DataPoint {
  label: string;
  value: number;
}

interface ChartProps {
  data: DataPoint[];
  type: "bar" | "line" | "area";
  height?: number;
  color?: "gold" | "navy" | "green" | "role";
  roleColor?: string;
  valueFormatter?: (val: number) => string;
}

export default function Chart({
  data,
  type,
  height = 200,
  color = "gold",
  roleColor,
  valueFormatter = (val) => String(val),
}: ChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  if (!data || data.length === 0) return null;

  const maxVal = Math.max(...data.map((d) => d.value), 1);
  const padding = { top: 20, right: 10, bottom: 30, left: 45 };
  const viewWidth = 500;
  const viewHeight = height;

  const graphWidth = viewWidth - padding.left - padding.right;
  const graphHeight = viewHeight - padding.top - padding.bottom;

  // Grid lines
  const ticks = 4;
  const yTicks = Array.from({ length: ticks + 1 }, (_, i) => {
    const ratio = i / ticks;
    const value = maxVal * ratio;
    const y = padding.top + graphHeight * (1 - ratio);
    return { y, value };
  });

  // Color mappings
  const strokeColor = roleColor
    ? roleColor
    : color === "gold"
    ? "#C9960C"
    : color === "green"
    ? "#10B981"
    : "#1E4A85";

  const fillColor = roleColor
    ? roleColor + "22"
    : color === "gold"
    ? "url(#goldGrad)"
    : color === "green"
    ? "url(#greenGrad)"
    : "url(#navyGrad)";

  // Line & Area calculations
  const points = data.map((d, i) => {
    const x = padding.left + (i / (data.length - 1)) * graphWidth;
    const y = padding.top + graphHeight * (1 - d.value / maxVal);
    return { x, y, ...d };
  });

  const linePath = points
    .map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`))
    .join(" ");

  const areaPath = points.length > 0
    ? `${linePath} L ${points[points.length - 1].x} ${padding.top + graphHeight} L ${points[0].x} ${padding.top + graphHeight} Z`
    : "";

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setTooltipPos({ x, y: y - 10 });
  };

  return (
    <div className="relative w-full" style={{ height: `${viewHeight}px` }}>
      <svg
        className="w-full h-full select-none overflow-visible"
        viewBox={`0 0 ${viewWidth} ${viewHeight}`}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoveredIndex(null)}
      >
        <defs>
          <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#C9960C" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#C9960C" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="navyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E4A85" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#1E4A85" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="greenGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* Y-Axis Grid Lines & Labels */}
        {yTicks.map((t, i) => (
          <g key={i} className="opacity-40">
            <line
              x1={padding.left}
              y1={t.y}
              x2={viewWidth - padding.right}
              y2={t.y}
              stroke="var(--color-border, rgba(255,255,255,0.06))"
              strokeWidth={1}
              strokeDasharray="4 4"
            />
            <text
              x={padding.left - 8}
              y={t.y + 4}
              textAnchor="end"
              className="text-[10px] font-medium fill-[var(--color-text-muted,rgba(255,255,255,0.4))]"
            >
              {valueFormatter(t.value)}
            </text>
          </g>
        ))}

        {/* X-Axis Labels */}
        {data.map((d, i) => {
          const x = padding.left + (i / (data.length - 1 || 1)) * graphWidth;
          const barWidth = Math.max(10, graphWidth / data.length * 0.6);
          const xBar = padding.left + (i * (graphWidth / data.length)) + (graphWidth / data.length - barWidth) / 2;
          const xText = type === "bar" ? xBar + barWidth / 2 : x;
          
          return (
            <text
              key={i}
              x={xText}
              y={viewHeight - 8}
              textAnchor="middle"
              className="text-[10px] font-semibold fill-[var(--color-text-muted,rgba(255,255,255,0.4))]"
            >
              {d.label}
            </text>
          );
        })}

        {/* Render BAR Chart */}
        {type === "bar" &&
          data.map((d, i) => {
            const barWidth = Math.max(10, graphWidth / data.length * 0.6);
            const w = barWidth;
            const h = graphHeight * (d.value / maxVal);
            const x = padding.left + (i * (graphWidth / data.length)) + (graphWidth / data.length - w) / 2;
            const y = padding.top + graphHeight - h;

            return (
              <g
                key={i}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIndex(i)}
              >
                {/* Visual Bar with Gradient */}
                <rect
                  x={x}
                  y={y}
                  width={w}
                  height={Math.max(2, h)}
                  rx={4}
                  className="transition-all duration-300"
                  fill={hoveredIndex === i ? strokeColor : fillColor}
                  stroke={strokeColor}
                  strokeWidth={hoveredIndex === i ? 1.5 : 0}
                  opacity={hoveredIndex !== null && hoveredIndex !== i ? 0.4 : 1}
                />
              </g>
            );
          })}

        {/* Render AREA Chart */}
        {type === "area" && areaPath && (
          <path
            d={areaPath}
            fill={fillColor}
            className="transition-all duration-500"
          />
        )}

        {/* Render LINE Chart (or line overlay for area) */}
        {(type === "line" || type === "area") && linePath && (
          <path
            d={linePath}
            fill="none"
            stroke={strokeColor}
            strokeWidth={2.5}
            strokeLinecap="round"
            className="transition-all duration-500"
          />
        )}

        {/* Hover spots and points for line/area */}
        {(type === "line" || type === "area") &&
          points.map((p, i) => (
            <g
              key={i}
              className="cursor-pointer"
              onMouseEnter={() => setHoveredIndex(i)}
            >
              {/* Invisible touch target */}
              <circle
                cx={p.x}
                cy={p.y}
                r={16}
                fill="transparent"
              />
              {/* Actual circle indicator */}
              <circle
                cx={p.x}
                cy={p.y}
                r={hoveredIndex === i ? 6 : 4}
                className="transition-all duration-200"
                fill={hoveredIndex === i ? strokeColor : "var(--color-surface, #0A1628)"}
                stroke={strokeColor}
                strokeWidth={hoveredIndex === i ? 2 : 1.5}
                opacity={hoveredIndex !== null && hoveredIndex !== i ? 0.3 : 1}
              />
            </g>
          ))}
      </svg>

      {/* HTML Absolute Tooltip overlay */}
      {hoveredIndex !== null && (
        <div
          className="absolute z-30 pointer-events-none bg-slate-950/90 border border-white/10 text-white rounded px-2.5 py-1.5 shadow-gold text-xs backdrop-blur-md transition-all duration-75 ease-out -translate-x-1/2 -translate-y-full flex flex-col gap-0.5"
          style={{
            left: `${(tooltipPos.x / viewWidth) * 100}%`,
            top: `${tooltipPos.y}px`,
          }}
        >
          <span className="text-[10px] text-white/50 uppercase tracking-wider font-bold">
            {data[hoveredIndex].label}
          </span>
          <span className="font-bold text-sm text-gold-400">
            {valueFormatter(data[hoveredIndex].value)}
          </span>
        </div>
      )}
    </div>
  );
}
