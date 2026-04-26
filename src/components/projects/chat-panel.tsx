import { ProjectChatWorkbench } from "@/components/projects/project-chat-workbench";

export function ChatPanel({
  title,
}: {
  title: string;
}) {
  return (
    <section className="p-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-950">{title}</h1>
        <div className="mt-6">
          <ProjectChatWorkbench />
        </div>
      </div>
    </section>
  );
}
