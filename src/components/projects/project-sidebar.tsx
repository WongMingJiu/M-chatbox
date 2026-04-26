type SidebarConversation = {
  id: string;
  title: string;
};

export function ProjectSidebar({
  projectName,
  conversations,
}: {
  projectName: string;
  conversations: SidebarConversation[];
}) {
  return (
    <aside className="border-r border-slate-200 bg-white p-4">
      <div className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
        {projectName}
      </div>
      <ul className="mt-4 grid gap-2">
        {conversations.map((conversation) => (
          <li
            key={conversation.id}
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-800"
          >
            {conversation.title}
          </li>
        ))}
      </ul>
    </aside>
  );
}
