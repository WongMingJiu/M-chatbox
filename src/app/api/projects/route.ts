export async function POST(request: Request) {
  const body = await request.json();

  return Response.json(
    {
      ok: true,
      name: body.name,
    },
    { status: 201 },
  );
}
