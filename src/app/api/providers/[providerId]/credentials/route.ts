import { createCredentialSchema } from "@/lib/validators/providers";
import { db } from "@/lib/db";
import { createCredential } from "@/server/model-center/provider-service";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ providerId: string }> },
) {
  const body = await request.json();
  const { providerId } = await params;
  const parsed = createCredentialSchema.parse(body);
  const credential = await createCredential(db, providerId, parsed);

  return Response.json(
    {
      ok: true,
      credential: {
        id: credential.id,
        providerId: credential.providerId,
        displayName: credential.displayName,
      },
    },
    { status: 201 },
  );
}
