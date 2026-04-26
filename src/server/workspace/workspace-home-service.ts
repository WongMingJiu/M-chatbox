export async function buildWorkspaceHomeData(input: {
  projects: Array<{ id: string; name: string; updatedAt: Date }>;
  conversations: Array<{
    id: string;
    title: string;
    updatedAt: Date;
    projectId: string;
  }>;
  files: Array<{ id: string; name: string; updatedAt: Date; projectId: string }>;
}) {
  return {
    recentConversations: [...input.conversations].sort(
      (a, b) => b.updatedAt.getTime() - a.updatedAt.getTime(),
    ),
    recentProjects: [...input.projects].sort(
      (a, b) => b.updatedAt.getTime() - a.updatedAt.getTime(),
    ),
    recentFiles: [...input.files].sort(
      (a, b) => b.updatedAt.getTime() - a.updatedAt.getTime(),
    ),
  };
}
