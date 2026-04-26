import { createCredentialSchema } from "@/lib/validators/providers";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ providerId: string }> },
) {
  const body = await request.json();
  const { providerId } = await params;
  const parsed = createCredentialSchema.parse(body);

  return Response.json(
    {
      ok: true,
      providerId,
      displayName: parsed.displayName,
    },
    { status: 201 },
  );
}
