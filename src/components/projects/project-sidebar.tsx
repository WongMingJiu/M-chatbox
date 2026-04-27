import Link from "next/link";

type SidebarConversation = {
  id: string;
  title: string;
};

export function ProjectSidebar({
  projectId,
  projectName,
  conversations,
  activeConversationId,
}: {
  projectId: string;
  projectName: string;
  conversations: SidebarConversation[];
  activeConversationId?: string | null;
}) {
  return (
    <aside className="border-r border-slate-200 bg-white p-4">
      <div className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
        {projectName}
      </div>
      <ul className="mt-4 grid gap-2">
        {conversations.map((conversation) => (
          <Link
            key={conversation.id}
            href={`/projects/${projectId}?conversationId=${conversation.id}`}
            className={[
              "rounded-xl border px-3 py-2 text-sm text-slate-800",
              activeConversationId === conversation.id
                ? "border-slate-900 bg-slate-950 text-white"
                : "border-slate-200",
            ].join(" ")}
          >
            {conversation.title}
          </Link>
        ))}
      </ul>
    </aside>
  );
}
