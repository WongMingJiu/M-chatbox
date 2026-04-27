import Link from "next/link";
import { CreateProjectCard } from "@/components/workspace/create-project-card";
import { RecentConversationsList } from "@/components/workspace/recent-conversations-list";
import { RecentProjectsList } from "@/components/workspace/recent-projects-list";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function WorkspacePage() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-16">
        <h1 className="text-3xl font-semibold">Welcome to AI Workspace</h1>
        <p className="mt-4 text-slate-600">
          Sign in with Supabase Magic Link to load your projects and recent conversations.
        </p>
        <Link
          href="/auth/login"
          className="mt-8 w-fit rounded-xl bg-slate-950 px-5 py-3 text-sm font-medium text-white"
        >
          Go to login
        </Link>
      </main>
    );
  }

  let recentProjects: Array<{ id: string; name: string }> = [];
  let recentConversations: Array<{ id: string; title: string; projectId: string }> = [];
  let recentFiles: Array<{ id: string; name: string; projectId: string }> = [];
  let dataError: string | null = null;

  try {
    const projects = await db.project.findMany({
      where: { userId: user.id },
      orderBy: { updatedAt: "desc" },
      take: 6,
      include: {
        conversations: {
          orderBy: { updatedAt: "desc" },
          take: 5,
        },
        files: {
          orderBy: { createdAt: "desc" },
          take: 5,
        },
      },
    });

    recentProjects = projects.map((project) => ({
      id: project.id,
      name: project.name,
    }));
    recentConversations = projects
      .flatMap((project) =>
        project.conversations.map((conversation) => ({
          id: conversation.id,
          title: conversation.title,
          projectId: project.id,
          updatedAt: conversation.updatedAt,
        })),
      )
      .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
      .slice(0, 8)
      .map(({ updatedAt: _updatedAt, ...conversation }) => conversation);
    recentFiles = projects
      .flatMap((project) =>
        project.files.map((file) => ({
          id: file.id,
          name: file.name,
          projectId: project.id,
          createdAt: file.createdAt,
        })),
      )
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, 8)
      .map(({ createdAt: _createdAt, ...file }) => file);
  } catch (cause) {
    dataError =
      cause instanceof Error
        ? cause.message
        : "Database tables are not ready yet.";
  }

  return (
    <main className="mx-auto grid max-w-6xl gap-10 px-6 py-10">
      <CreateProjectCard />
      {dataError ? (
        <section className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          {dataError}
        </section>
      ) : null}
      <section className="grid gap-4">
        <h2 className="text-2xl font-medium">Recent Conversations</h2>
        <RecentConversationsList conversations={recentConversations} />
      </section>
      <section className="grid gap-4">
        <h2 className="text-2xl font-medium">Recent Projects</h2>
        <RecentProjectsList projects={recentProjects} />
      </section>
      <section className="grid gap-4">
        <h2 className="text-2xl font-medium">Recent Files</h2>
        <ul className="grid gap-3">
          {recentFiles.map((file) => (
            <li key={file.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <Link href={`/projects/${file.projectId}`} className="block">
                <div className="text-base font-medium text-slate-900">{file.name}</div>
                <div className="mt-1 text-sm text-slate-500">{file.projectId}</div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
