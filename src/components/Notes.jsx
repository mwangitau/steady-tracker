import React, { useState } from "react";

function formatTimestamp(ms) {
  const d = new Date(ms);
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }) + " · " + d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
}

export default function Notes({ notes, onAdd }) {
  const [text, setText] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleAdd() {
    if (!text.trim()) return;
    setSaving(true);
    await onAdd(text.trim());
    setText("");
    setSaving(false);
  }

  const sorted = [...notes].sort((a, b) => b.createdAt - a.createdAt);

  return (
    <div className="rounded-2xl p-5 mb-8 bg-surface border border-border">
      <div className="font-display text-lg mb-4 text-ink">Notes</div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write something — a thought, a win, a hard moment. Whenever you want."
        rows={3}
        className="w-full rounded-lg p-3 font-sans text-sm mb-3 resize-none bg-surface2 border border-border text-ink outline-none"
      />
      <button
        onClick={handleAdd}
        disabled={!text.trim() || saving}
        className={`px-4 py-2 rounded-lg font-sans text-sm font-medium mb-5 ${
          !text.trim() || saving ? "bg-surface2 text-dim cursor-not-allowed" : "bg-amber text-bg"
        }`}
      >
        {saving ? "Adding…" : "Add note"}
      </button>

      {sorted.length > 0 && (
        <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
          {sorted.map((n) => (
            <div key={n.id} className="rounded-lg p-3 bg-surface2 border border-border">
              <div className="font-mono text-xs text-dim mb-1">{formatTimestamp(n.createdAt)}</div>
              <div className="font-sans text-sm text-ink whitespace-pre-wrap">{n.text}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
