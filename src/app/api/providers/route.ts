import { createProviderSchema } from "@/lib/validators/providers";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = createProviderSchema.parse(body);

  return Response.json(
    {
      ok: true,
      provider: parsed,
    },
    { status: 201 },
  );
}
