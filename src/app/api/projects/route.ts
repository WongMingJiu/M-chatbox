import { db } from "@/lib/db";
import { requireCurrentUser } from "@/lib/auth";
import { createProject } from "@/server/projects/project-repository";

export async function POST(request: Request) {
  const body = await request.json();
  const user = await requireCurrentUser();
  const project = await createProject(db, {
    userId: user.id,
    name: body.name,
    description: body.description ?? "",
    defaultModelName: body.defaultModelName ?? "gpt-4.1-mini",
  });

  return Response.json(
    {
      ok: true,
      project,
    },
    { status: 201 },
  );
}
