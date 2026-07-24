import React from "react";
import { Flame, Coins, Clock } from "lucide-react";

export default function Metrics({ days, moneySaved, hoursSaved, currency }) {
  return (
    <div className="grid grid-cols-3 gap-3 mb-10">
      <div className="rounded-2xl p-4 bg-surface border border-border">
        <Flame size={16} className="text-amber" />
        <div className="font-display text-2xl mt-2 text-ink">{days}</div>
        <div className="font-mono text-xs mt-1 text-dim">day streak</div>
      </div>
      <div className="rounded-2xl p-4 bg-surface border border-border">
        <Coins size={16} className="text-teal" />
        <div className="font-display text-2xl mt-2 text-ink">
          {currency} {moneySaved.toLocaleString()}
        </div>
        <div className="font-mono text-xs mt-1 text-dim">saved</div>
      </div>
      <div className="rounded-2xl p-4 bg-surface border border-border">
        <Clock size={16} className="text-coral" />
        <div className="font-display text-2xl mt-2 text-ink">{hoursSaved}h</div>
        <div className="font-mono text-xs mt-1 text-dim">reclaimed</div>
      </div>
    </div>
  );
}
