import { ChatPanel } from "@/components/projects/chat-panel";
import { ContextPanel } from "@/components/projects/context-panel";
import { ProjectSidebar } from "@/components/projects/project-sidebar";

const mockProject = {
  project: { id: "proj_1", name: "Alpha" },
  conversations: [
    { id: "conv_1", title: "Draft PRD" },
    { id: "conv_2", title: "Summarize brief" },
  ],
  notes: [{ id: "note_1", title: "Summary" }],
  files: [{ id: "file_1", name: "brief.pdf" }],
};

export default function ProjectPage() {
  return (
    <main className="grid min-h-screen grid-cols-[280px_1fr_340px] bg-slate-50">
      <ProjectSidebar
        projectName={mockProject.project.name}
        conversations={mockProject.conversations}
      />
      <ChatPanel title={mockProject.conversations[0].title} />
      <ContextPanel notes={mockProject.notes} files={mockProject.files} />
    </main>
  );
}
