import { chatRequestSchema } from "@/lib/validators/chat";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = chatRequestSchema.parse(body);

  return Response.json({
    ok: true,
    conversationId: parsed.conversationId,
    providerId: parsed.providerId,
    modelName: parsed.modelName,
  });
}
