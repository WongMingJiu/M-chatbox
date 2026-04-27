import { createAdminClient } from "@/lib/supabase/admin";

export async function uploadToStorage(input: {
  bucket: string;
  path: string;
  bytes: Buffer;
  contentType?: string;
}) {
  const supabase = createAdminClient();
  const { error } = await supabase.storage
    .from(input.bucket)
    .upload(input.path, input.bytes, {
      contentType: input.contentType,
      upsert: true,
    });

  if (error) {
    throw error;
  }

  return {
    bucket: input.bucket,
    path: input.path,
    size: input.bytes.byteLength,
  };
}
