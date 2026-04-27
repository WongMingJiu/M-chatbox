import { ProjectChatWorkbench } from "@/components/projects/project-chat-workbench";

export function ChatPanel({
  projectId,
  conversationId,
  title,
}: {
  projectId: string;
  conversationId?: string | null;
  title: string;
}) {
  return (
    <section className="p-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-950">{title}</h1>
        {conversationId ? (
          <p className="mt-2 text-sm text-slate-500">
            Active conversation: {conversationId}
          </p>
        ) : null}
        <div className="mt-6">
          <ProjectChatWorkbench
            projectId={projectId}
            conversationId={conversationId}
          />
        </div>
      </div>
    </section>
  );
}
