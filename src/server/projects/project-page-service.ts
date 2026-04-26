export async function buildProjectPageData(input: {
  project: { id: string; name: string };
  conversations: Array<{ id: string; title: string }>;
  notes: Array<{ id: string; title: string }>;
  files: Array<{ id: string; name: string }>;
}) {
  return {
    project: input.project,
    sidebarConversations: input.conversations,
    activeConversation: input.conversations[0] ?? null,
    context: {
      notes: input.notes,
      files: input.files,
    },
  };
}
