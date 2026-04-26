import { uploadFileSchema } from "@/lib/validators/files";

export async function POST(request: Request) {
  const formData = await request.formData();
  const projectId = String(formData.get("projectId") ?? "");
  const file = formData.get("file") as File;
  uploadFileSchema.parse({
    projectId,
    filename: file.name,
  });

  return Response.json(
    {
      ok: true,
      name: file.name,
      projectId,
    },
    { status: 201 },
  );
}
