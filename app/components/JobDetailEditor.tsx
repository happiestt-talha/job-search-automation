"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { Job, JobStatus, JOB_STATUSES } from "@/lib/types";

function StarRating({
  rating,
  onChange,
}: {
  rating: number;
  onChange: (r: number) => void;
}) {
  const [hover, setHover] = useState(0);

  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          className="star-btn p-0.5 focus:outline-none"
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(0)}
          onClick={() => onChange(star)}
        >
          <svg
            className={`w-7 h-7 transition-colors duration-150 ${
              star <= (hover || rating)
                ? "text-amber-400 drop-shadow-[0_0_6px_rgba(251,191,36,0.4)]"
                : "text-slate-600"
            }`}
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        </button>
      ))}
    </div>
  );
}

export default function JobDetailEditor({ job }: { job: Job }) {
  const [status, setStatus] = useState<JobStatus>(job.status ?? "New");
  const [rating, setRating] = useState(job.rating ?? 0);
  const [notes, setNotes] = useState(job.notes ?? "");
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{
    msg: string;
    type: "success" | "error";
  } | null>(null);

  function showToast(msg: string, type: "success" | "error") {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }

  async function updateField(field: string, value: unknown) {
    const { error } = await supabase
      .from("jobs")
      .update({ [field]: value, updated_at: new Date().toISOString() })
      .eq("id", job.id);

    if (error) {
      showToast(`Failed to update ${field}`, "error");
    } else {
      showToast(
        `${field.charAt(0).toUpperCase() + field.slice(1)} updated`,
        "success"
      );
    }
  }

  async function handleStatusChange(newStatus: JobStatus) {
    setStatus(newStatus);
    await updateField("status", newStatus);
  }

  async function handleRatingChange(newRating: number) {
    setRating(newRating);
    await updateField("rating", newRating);
  }

  async function handleNotesSave() {
    setSaving(true);
    await updateField("notes", notes);
    setSaving(false);
  }

  return (
    <div className="space-y-6">
      {/* Toast notification */}
      {toast && (
        <div
          className={`fixed top-20 right-6 z-50 px-4 py-3 rounded-lg text-sm font-medium shadow-lg animate-fade-in ${
            toast.type === "success"
              ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
              : "bg-red-500/20 text-red-400 border border-red-500/30"
          }`}
        >
          {toast.msg}
        </div>
      )}

      {/* Status */}
      <div className="glass rounded-xl p-5">
        <label className="block text-xs font-semibold text-foreground-muted uppercase tracking-wider mb-2">
          Status
        </label>
        <select
          value={status}
          onChange={(e) => handleStatusChange(e.target.value as JobStatus)}
          className="w-full px-4 py-2.5 bg-background-secondary border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all duration-200 cursor-pointer"
        >
          {JOB_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {/* Rating */}
      <div className="glass rounded-xl p-5">
        <label className="block text-xs font-semibold text-foreground-muted uppercase tracking-wider mb-2">
          Rating
        </label>
        <StarRating rating={rating} onChange={handleRatingChange} />
      </div>

      {/* Notes */}
      <div className="glass rounded-xl p-5">
        <label className="block text-xs font-semibold text-foreground-muted uppercase tracking-wider mb-2">
          Notes
        </label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={5}
          placeholder="Add your notes about this job…"
          className="w-full px-4 py-3 bg-background-secondary border border-border rounded-lg text-sm text-foreground placeholder:text-foreground-muted focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all duration-200 resize-y"
        />
        <button
          onClick={handleNotesSave}
          disabled={saving}
          className="mt-3 px-5 py-2 bg-accent hover:bg-accent-hover text-background-secondary font-semibold text-sm rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          {saving ? "Saving…" : "Save Notes"}
        </button>
      </div>
    </div>
  );
}
