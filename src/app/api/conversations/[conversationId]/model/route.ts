import { bindConversationModelSchema } from "@/lib/validators/providers";
import { db } from "@/lib/db";
import { bindConversationModel } from "@/server/model-center/provider-service";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ conversationId: string }> },
) {
  const body = await request.json();
  const { conversationId } = await params;
  const parsed = bindConversationModelSchema.parse(body);
  const conversation = await bindConversationModel(db, {
    conversationId,
    ...parsed,
  });

  return Response.json({
    ok: true,
    conversation,
  });
}
