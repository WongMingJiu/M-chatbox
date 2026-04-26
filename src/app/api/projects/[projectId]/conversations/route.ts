export async function POST(
  request: Request,
  { params }: { params: Promise<{ projectId: string }> },
) {
  const body = await request.json();
  const { projectId } = await params;

  return Response.json(
    {
      ok: true,
      projectId,
      title: body.title ?? "New Chat",
    },
    { status: 201 },
  );
}
