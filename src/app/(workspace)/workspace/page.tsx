"use client";

import Link from "next/link";
import { useState } from "react";
import { RecentConversationsList } from "@/components/workspace/recent-conversations-list";
import { RecentProjectsList } from "@/components/workspace/recent-projects-list";

const mockData = {
  recentConversations: [
    { id: "conv_1", title: "Draft PRD", projectId: "proj_1" },
    { id: "conv_2", title: "Summarize launch notes", projectId: "proj_2" },
  ],
  recentProjects: [
    { id: "proj_1", name: "Alpha" },
    { id: "proj_2", name: "Launch Plan" },
  ],
  recentFiles: [{ id: "file_1", name: "brief.pdf", projectId: "proj_1" }],
};

export default function WorkspacePage() {
  const [showCreateProject, setShowCreateProject] = useState(false);

  return (
    <main className="mx-auto grid max-w-6xl gap-10 px-6 py-10">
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
            onClick={() => setShowCreateProject(true)}
            className="rounded-xl bg-slate-950 px-4 py-2 text-sm font-medium text-white"
          >
            New Project
          </button>
        </div>
        {showCreateProject ? (
          <div className="mt-6 grid gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <label className="text-sm font-medium text-slate-700" htmlFor="project-name">
              Project name
            </label>
            <input
              id="project-name"
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
              placeholder="Launch Plan"
            />
            <Link
              href="/projects/proj_1"
              className="w-fit rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-900"
            >
              Create project
            </Link>
          </div>
        ) : null}
      </section>
      <section className="grid gap-4">
        <h2 className="text-2xl font-medium">Recent Conversations</h2>
        <RecentConversationsList conversations={mockData.recentConversations} />
      </section>
      <section className="grid gap-4">
        <h2 className="text-2xl font-medium">Recent Projects</h2>
        <RecentProjectsList projects={mockData.recentProjects} />
      </section>
      <section className="grid gap-4">
        <h2 className="text-2xl font-medium">Recent Files</h2>
        <ul className="grid gap-3">
          {mockData.recentFiles.map((file) => (
            <li key={file.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="text-base font-medium text-slate-900">{file.name}</div>
              <div className="mt-1 text-sm text-slate-500">{file.projectId}</div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
