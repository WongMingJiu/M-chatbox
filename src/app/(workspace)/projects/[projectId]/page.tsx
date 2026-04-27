import { ChatPanel } from "@/components/projects/chat-panel";
import { ContextPanel } from "@/components/projects/context-panel";
import { ProjectSidebar } from "@/components/projects/project-sidebar";
import { db } from "@/lib/db";

export default async function ProjectPage({
  params,
  searchParams,
}: {
  params: Promise<{ projectId: string }>;
  searchParams?: Promise<{ conversationId?: string }>;
}) {
  const { projectId } = await params;
  const resolvedSearchParams = await searchParams;
  const requestedConversationId = resolvedSearchParams?.conversationId;
  let project = null;
  let dataError: string | null = null;

  try {
    project = await db.project.findUnique({
      where: { id: projectId },
      include: {
        conversations: {
          orderBy: { updatedAt: "desc" },
        },
        notes: {
          orderBy: { updatedAt: "desc" },
        },
        files: {
          orderBy: { createdAt: "desc" },
        },
      },
    });
  } catch (cause) {
    dataError =
      cause instanceof Error
        ? cause.message
        : "Database tables are not initialized yet.";
  }

  if (!project) {
    return (
      <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-16">
        <h1 className="text-3xl font-semibold">Project not found</h1>
        <p className="mt-4 text-slate-600">
          This project does not exist yet, or the database tables are not initialized.
        </p>
        {dataError ? (
          <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            {dataError}
          </p>
        ) : null}
      </main>
    );
  }

  const activeConversation =
    project.conversations.find(
      (conversation) => conversation.id === requestedConversationId,
    ) ?? project.conversations[0] ?? null;

  return (
    <main className="grid min-h-screen grid-cols-[280px_1fr_340px] bg-slate-50">
      <ProjectSidebar
        projectId={project.id}
        projectName={project.name}
        conversations={project.conversations}
        activeConversationId={activeConversation?.id ?? null}
      />
      <ChatPanel
        projectId={project.id}
        conversationId={activeConversation?.id ?? null}
        title={activeConversation?.title ?? "New Chat"}
      />
      <ContextPanel
        projectId={project.id}
        notes={project.notes}
        files={project.files}
      />
    </main>
  );
}
