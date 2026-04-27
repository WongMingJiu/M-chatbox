import { createProjectSchema, type CreateProjectInput } from "@/lib/validators/projects";

export async function createProject(prisma: any, input: CreateProjectInput) {
  const parsed = createProjectSchema.parse(input);

  return prisma.project.create({
    data: {
      userId: parsed.userId,
      name: parsed.name,
      description: parsed.description ?? "",
      conversations: {
        create: {
          title: "New Chat",
          defaultModelName: parsed.defaultModelName
        }
      }
    },
    include: {
      conversations: true
    }
  });
}

export async function createConversation(
  prisma: any,
  input: {
    projectId: string;
    title?: string;
    defaultModelName: string;
    defaultProviderId?: string | null;
  },
) {
  return prisma.conversation.create({
    data: {
      projectId: input.projectId,
      title: input.title?.trim() || "New Chat",
      defaultModelName: input.defaultModelName,
      defaultProviderId: input.defaultProviderId ?? null,
    },
  });
}
