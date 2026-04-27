import { createProviderSchema } from "@/lib/validators/providers";
import { db } from "@/lib/db";
import { requireCurrentUser } from "@/lib/auth";
import { createProvider } from "@/server/model-center/provider-service";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = createProviderSchema.parse(body);
  const user = await requireCurrentUser();
  const provider = await createProvider(db, user.id, parsed);

  return Response.json(
    {
      ok: true,
      provider,
    },
    { status: 201 },
  );
}
