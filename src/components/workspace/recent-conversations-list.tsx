import Link from "next/link";

type RecentConversation = {
  id: string;
  title: string;
  projectId: string;
};

export function RecentConversationsList({
  conversations,
}: {
  conversations: RecentConversation[];
}) {
  return (
    <ul className="grid gap-3">
      {conversations.map((conversation) => (
        <li key={conversation.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <Link
            href={`/projects/${conversation.projectId}?conversationId=${conversation.id}`}
            className="block"
          >
            <div className="text-sm text-slate-500">{conversation.projectId}</div>
            <div className="mt-1 text-base font-medium text-slate-900">
              {conversation.title}
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
