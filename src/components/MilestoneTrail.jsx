import React from "react";
import { MILESTONES } from "../lib/dates";

export default function MilestoneTrail({ days }) {
  const n = MILESTONES.length;
  const pathW = 800, pathH = 200, padX = 40, padY = 30;

  const points = MILESTONES.map((m, i) => {
    const x = padX + (i / (n - 1)) * (pathW - padX * 2);
    const wobble = i % 3 === 0 ? -10 : i % 3 === 1 ? 8 : -4;
    const y = pathH - padY - (i / (n - 1)) * (pathH - padY * 2) + wobble;
    return { x, y, m };
  });

  const pathD = points.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`)).join(" ");
  const currentIdx = points.reduce((acc, p, i) => (p.m.days <= days ? i : acc), -1);
  const nextMilestone = MILESTONES.find((m) => m.days > days) || null;

  return (
    <div className="rounded-2xl p-5 overflow-x-auto bg-surface border border-border">
      <svg viewBox={`0 0 ${pathW} ${pathH}`} width="100%" height="180" style={{ minWidth: "600px" }}>
        <path d={pathD} fill="none" stroke="#2A3E42" strokeWidth="2" />
        {currentIdx >= 0 && (
          <path
            d={points
              .slice(0, currentIdx + 1)
              .map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`))
              .join(" ")}
            fill="none"
            stroke="#4FD1C5"
            strokeWidth="2.5"
          />
        )}
        {points.map((p, i) => {
          const reached = p.m.days <= days;
          const isNext = nextMilestone && p.m.days === nextMilestone.days;
          return (
            <g key={i}>
              <circle
                cx={p.x}
                cy={p.y}
                r={reached ? 7 : 5}
                fill={reached ? "#E8B04B" : "#1D2E32"}
                stroke={isNext ? "#4FD1C5" : "#2A3E42"}
                strokeWidth={isNext ? 2.5 : 1.5}
              />
              <text
                x={p.x}
                y={p.y - 16}
                textAnchor="middle"
                fontSize="10"
                fontFamily="IBM Plex Mono, monospace"
                fill={reached ? "#F2EFE9" : "#9FB3B6"}
              >
                {p.m.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
