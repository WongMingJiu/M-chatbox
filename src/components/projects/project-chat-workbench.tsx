"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { NoteDraftSheet } from "@/components/notes/note-draft-sheet";

export function ProjectChatWorkbench({
  projectId,
  conversationId,
}: {
  projectId: string;
  conversationId?: string | null;
}) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [showDraft, setShowDraft] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [draftNote, setDraftNote] = useState<{
    id: string;
    title: string;
    content: string;
  } | null>(null);

  async function handleCreateDraft() {
    setError(null);
    setSaved(false);

    try {
      const response = await fetch("/api/notes/drafts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          projectId,
          title: "Launch Plan Summary",
          content: message || "Summarize this plan.",
          sourceRefs: conversationId ? [conversationId] : [],
        }),
      });
      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error ?? "Failed to create note draft");
      }

      setDraftNote(payload.note ?? payload.draft);
      setShowDraft(true);
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : "Failed to create note draft",
      );
    }
  }

  async function handleConfirmDraft() {
    if (!draftNote) {
      return;
    }

    setError(null);

    try {
      const response = await fetch(`/api/notes/${draftNote.id}/confirm`, {
        method: "POST",
      });
      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error ?? "Failed to confirm note");
      }

      setSaved(true);
      router.refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Failed to confirm note");
    }
  }

  return (
    <div className="grid gap-4">
      <label
        className="text-sm font-medium text-slate-700"
        htmlFor="project-message"
      >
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
          onClick={handleCreateDraft}
          className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-900"
        >
          Create note draft
        </button>
      </div>
      {error ? <p className="text-sm text-rose-700">{error}</p> : null}
      {showDraft && draftNote ? (
        <div className="grid gap-3">
          <NoteDraftSheet
            title={draftNote.title}
            content={draftNote.content}
          />
          <p className="text-xs text-slate-500">
            Project: {projectId}
            {conversationId ? ` · Conversation: ${conversationId}` : ""}
          </p>
          <button
            type="button"
            onClick={handleConfirmDraft}
            className="w-fit rounded-xl bg-emerald-600 px-4 py-2 text-sm font-medium text-white"
          >
            Confirm and save
          </button>
          {saved ? (
            <p className="text-sm font-medium text-emerald-700">
              Saved to Notes
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
