"use client";

import { useState } from "react";
import { NoteDraftSheet } from "@/components/notes/note-draft-sheet";

export function ProjectChatWorkbench() {
  const [message, setMessage] = useState("");
  const [showDraft, setShowDraft] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <div className="grid gap-4">
      <label className="text-sm font-medium text-slate-700" htmlFor="project-message">
        Message the project...
      </label>
      <textarea
        id="project-message"
        placeholder="Message the project..."
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        className="min-h-32 rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm"
      />
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => setSaved(false)}
          className="rounded-xl bg-slate-950 px-4 py-2 text-sm font-medium text-white"
        >
          Send
        </button>
        <button
          type="button"
          onClick={() => {
            setShowDraft(true);
            setSaved(false);
          }}
          className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-900"
        >
          Create note draft
        </button>
      </div>
      {showDraft ? (
        <div className="grid gap-3">
          <NoteDraftSheet
            title="Launch Plan Summary"
            content={message || "Summarize this plan."}
          />
          <button
            type="button"
            onClick={() => setSaved(true)}
            className="w-fit rounded-xl bg-emerald-600 px-4 py-2 text-sm font-medium text-white"
          >
            Confirm and save
          </button>
          {saved ? (
            <p className="text-sm font-medium text-emerald-700">Saved to Notes</p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
