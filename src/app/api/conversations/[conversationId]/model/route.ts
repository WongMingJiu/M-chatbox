import { bindConversationModelSchema } from "@/lib/validators/providers";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ conversationId: string }> },
) {
  const body = await request.json();
  const { conversationId } = await params;
  const parsed = bindConversationModelSchema.parse(body);

  return Response.json({
    ok: true,
    conversationId,
    providerId: parsed.providerId,
    modelName: parsed.modelName,
  });
}
