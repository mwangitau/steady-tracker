import React, { useMemo } from "react";
import { Check } from "lucide-react";
import { toDateKey } from "../lib/dates";

export default function History({ entriesByDate }) {
  const last7 = useMemo(() => {
    const arr = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = toDateKey(d);
      arr.push({
        key,
        label: d.toLocaleDateString("en-GB", { weekday: "short" }),
        entry: entriesByDate[key],
      });
    }
    return arr;
  }, [entriesByDate]);

  return (
    <div className="rounded-2xl p-5 bg-surface border border-border">
      <div className="font-mono text-xs uppercase tracking-widest mb-4 text-dim">Last 7 days</div>
      <div className="flex justify-between gap-1">
        {last7.map((d) => (
          <div key={d.key} className="flex flex-col items-center gap-1.5 flex-1">
            <div className="font-mono text-xs text-dim">{d.label}</div>
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center border ${
                d.entry ? "bg-teal border-teal" : "bg-surface2 border-border"
              }`}
            >
              {d.entry ? <Check size={13} className="text-bg" /> : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
