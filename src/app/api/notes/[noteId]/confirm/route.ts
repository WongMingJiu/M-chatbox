export async function POST(
  _: Request,
  { params }: { params: Promise<{ noteId: string }> },
) {
  const { noteId } = await params;

  return Response.json({
    ok: true,
    noteId,
    status: "published",
  });
}
