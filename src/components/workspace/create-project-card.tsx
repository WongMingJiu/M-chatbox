"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function CreateProjectCard() {
  const router = useRouter();
  const [show, setShow] = useState(false);
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleCreateProject() {
    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          description: "",
          defaultModelName: "gpt-4.1-mini",
        }),
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error ?? "Failed to create project");
      }

      router.push(`/projects/${payload.project.id}`);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Failed to create project");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold">Recent Conversations</h1>
          <p className="mt-2 text-sm text-slate-600">
            Resume work from your latest project threads.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShow(true)}
          className="rounded-xl bg-slate-950 px-4 py-2 text-sm font-medium text-white"
        >
          New Project
        </button>
      </div>
      {show ? (
        <div className="mt-6 grid gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <label className="text-sm font-medium text-slate-700" htmlFor="project-name">
            Project name
          </label>
          <input
            id="project-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            placeholder="Launch Plan"
          />
          <button
            type="button"
            onClick={handleCreateProject}
            disabled={submitting}
            className="w-fit rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-900 disabled:opacity-60"
          >
            {submitting ? "Creating..." : "Create project"}
          </button>
          {error ? (
            <p className="text-sm text-rose-700">{error}</p>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
