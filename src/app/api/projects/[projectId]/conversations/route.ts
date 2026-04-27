import { db } from "@/lib/db";
import { createConversation } from "@/server/projects/project-repository";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ projectId: string }> },
) {
  const body = await request.json();
  const { projectId } = await params;
  const conversation = await createConversation(db, {
    projectId,
    title: body.title,
    defaultModelName: body.defaultModelName ?? "gpt-4.1-mini",
    defaultProviderId: body.defaultProviderId ?? null,
  });

  return Response.json(
    {
      ok: true,
      conversation,
    },
    { status: 201 },
  );
}
