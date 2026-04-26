export async function uploadToStorage(input: {
  bucket: string;
  path: string;
  bytes: Buffer;
}) {
  return {
    bucket: input.bucket,
    path: input.path,
    size: input.bytes.byteLength,
  };
}
