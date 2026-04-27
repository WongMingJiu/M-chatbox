"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useState } from "react";

type NoteItem = {
  id: string;
  title: string;
};

type FileItem = {
  id: string;
  name: string;
};

export function ContextPanel({
  projectId,
  notes,
  files,
}: {
  projectId: string;
  notes: NoteItem[];
  files: FileItem[];
}) {
  const router = useRouter();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleUpload() {
    if (!selectedFile) {
      setError("Choose a file first");
      return;
    }

    setError(null);

    const formData = new FormData();
    formData.set("projectId", projectId);
    formData.set("file", selectedFile);

    const response = await fetch("/api/files", {
      method: "POST",
      body: formData,
    });
    const payload = await response.json();

    if (!response.ok) {
      setError(payload.error ?? "Failed to upload file");
      return;
    }

    setSelectedFile(null);
    router.refresh();
  }

  return (
    <aside className="border-l border-slate-200 bg-slate-50 p-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="text-sm font-semibold text-slate-900">Notes</h2>
        <ul className="mt-3 grid gap-2 text-sm text-slate-600">
          {notes.map((note) => (
            <li key={note.id}>{note.title}</li>
          ))}
        </ul>
      </div>
      <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="text-sm font-semibold text-slate-900">Files</h2>
        <ul className="mt-3 grid gap-2 text-sm text-slate-600">
          {files.map((file) => (
            <li key={file.id}>{file.name}</li>
          ))}
        </ul>
        <div className="mt-4 grid gap-3">
          <label
            className="text-sm font-medium text-slate-700"
            htmlFor="context-file-upload"
          >
            Upload file
          </label>
          <input
            id="context-file-upload"
            type="file"
            onChange={(event) =>
              setSelectedFile(event.target.files?.[0] ?? null)
            }
            className="text-sm"
          />
          <button
            type="button"
            onClick={handleUpload}
            className="w-fit rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-900"
          >
            Upload file
          </button>
          {error ? <p className="text-sm text-rose-700">{error}</p> : null}
        </div>
      </div>
    </aside>
  );
}
