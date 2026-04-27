import { uploadFileSchema } from "@/lib/validators/files";
import { db } from "@/lib/db";
import { processUploadedFile } from "@/server/files/file-processor";
import { uploadToStorage } from "@/server/files/storage";

export async function POST(request: Request) {
  const formData = await request.formData();
  const projectId = String(formData.get("projectId") ?? "");
  const file = formData.get("file") as File;
  const parsed = uploadFileSchema.parse({
    projectId,
    filename: file.name,
  });
  const bytes = Buffer.from(await file.arrayBuffer());
  const processed = await processUploadedFile({
    filename: file.name,
    bytes,
  });
  const bucket = process.env.SUPABASE_STORAGE_BUCKET ?? "project-files";
  const storagePath = `${parsed.projectId}/${Date.now()}-${file.name}`;
  const uploaded = await uploadToStorage({
    bucket,
    path: storagePath,
    bytes,
    contentType: file.type,
  });
  const fileRecord = await db.file.create({
    data: {
      projectId: parsed.projectId,
      name: file.name,
      kind: processed.kind,
      parseStatus: processed.parseStatus,
      storagePath: uploaded.path,
      bucket: uploaded.bucket,
    },
  });

  return Response.json(
    {
      ok: true,
      file: fileRecord,
    },
    { status: 201 },
  );
}
