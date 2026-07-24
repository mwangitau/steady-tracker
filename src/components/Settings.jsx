import React, { useState } from "react";
import { X } from "lucide-react";

export default function Settings({ profile, onSave, onClose }) {
  const [draft, setDraft] = useState(profile);
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    setSaving(true);
    await onSave(draft);
    setSaving(false);
  }

  return (
    <div
      className="fixed inset-0 flex items-center justify-center p-5"
      style={{ background: "rgba(0,0,0,0.6)", zIndex: 50 }}
    >
      <div className="w-full max-w-sm rounded-2xl p-5 bg-surface border border-border">
        <div className="flex items-center justify-between mb-5">
          <div className="font-display text-lg text-ink">Settings</div>
          <button onClick={onClose}>
            <X size={18} className="text-dim" />
          </button>
        </div>

        <label className="block font-mono text-xs uppercase tracking-widest mb-1.5 text-dim">
          Start date
        </label>
        <input
          type="date"
          value={draft.start_date}
          onChange={(e) => setDraft({ ...draft, start_date: e.target.value })}
          className="w-full rounded-lg p-2.5 font-sans text-sm mb-4 bg-surface2 border border-border text-ink"
        />

        <label className="block font-mono text-xs uppercase tracking-widest mb-1.5 text-dim">
          Currency
        </label>
        <input
          type="text"
          value={draft.currency}
          onChange={(e) => setDraft({ ...draft, currency: e.target.value })}
          className="w-full rounded-lg p-2.5 font-sans text-sm mb-4 bg-surface2 border border-border text-ink"
        />

        <label className="block font-mono text-xs uppercase tracking-widest mb-1.5 text-dim">
          Cost per day avoided
        </label>
        <input
          type="number"
          value={draft.cost_per_day}
          onChange={(e) => setDraft({ ...draft, cost_per_day: e.target.value })}
          className="w-full rounded-lg p-2.5 font-sans text-sm mb-4 bg-surface2 border border-border text-ink"
        />

        <label className="block font-mono text-xs uppercase tracking-widest mb-1.5 text-dim">
          Minutes per day reclaimed
        </label>
        <input
          type="number"
          value={draft.minutes_per_day}
          onChange={(e) => setDraft({ ...draft, minutes_per_day: e.target.value })}
          className="w-full rounded-lg p-2.5 font-sans text-sm mb-5 bg-surface2 border border-border text-ink"
        />

        <button
          onClick={handleSave}
          disabled={saving}
          className="w-full py-2.5 rounded-lg font-sans text-sm font-medium bg-teal text-bg disabled:opacity-60"
        >
          {saving ? "Saving…" : "Save settings"}
        </button>
      </div>
    </div>
  );
}
