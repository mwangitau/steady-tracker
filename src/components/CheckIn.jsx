import React, { useEffect, useState } from "react";
import { Check } from "lucide-react";

export default function CheckIn({ todayEntry, onSave }) {
  const [mood, setMood] = useState(todayEntry?.mood ?? null);
  const [urge, setUrge] = useState(todayEntry?.urge ?? null);
  const [note, setNote] = useState(todayEntry?.note ?? "");
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setMood(todayEntry?.mood ?? null);
    setUrge(todayEntry?.urge ?? null);
    setNote(todayEntry?.note ?? "");
  }, [todayEntry]);

  async function handleSave() {
    setSaving(true);
    await onSave({ mood, urge, note });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  const disabled = mood === null && urge === null;

  return (
    <div className="rounded-2xl p-5 mb-8 bg-surface border border-border">
      <div className="font-display text-lg mb-4 text-ink">Today's check-in</div>

      <div className="mb-4">
        <div className="font-mono text-xs uppercase tracking-widest mb-2 text-dim">Mood</div>
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((v) => (
            <button
              key={v}
              onClick={() => setMood(v)}
              className={`flex-1 py-2 rounded-lg font-mono text-sm border transition ${
                mood === v ? "bg-teal text-bg border-teal" : "bg-surface2 text-dim border-border"
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <div className="font-mono text-xs uppercase tracking-widest mb-2 text-dim">Urge intensity</div>
        <div className="flex gap-2">
          {[0, 1, 2, 3, 4, 5].map((v) => (
            <button
              key={v}
              onClick={() => setUrge(v)}
              className={`flex-1 py-2 rounded-lg font-mono text-sm border transition ${
                urge === v ? "bg-coral text-bg border-coral" : "bg-surface2 text-dim border-border"
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Anything on your mind today? (optional)"
        rows={2}
        className="w-full rounded-lg p-3 font-sans text-sm mb-4 resize-none bg-surface2 border border-border text-ink outline-none"
      />

      <button
        onClick={handleSave}
        disabled={disabled || saving}
        className={`w-full py-2.5 rounded-lg font-sans text-sm font-medium flex items-center justify-center gap-2 ${
          disabled ? "bg-surface2 text-dim cursor-not-allowed" : "bg-amber text-bg"
        }`}
      >
        {saved ? (
          <>
            <Check size={16} /> Saved
          </>
        ) : saving ? (
          "Saving…"
        ) : (
          "Save check-in"
        )}
      </button>
    </div>
  );
}
