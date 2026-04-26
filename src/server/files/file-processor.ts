import { detectFileKind } from "@/server/files/file-types";

export async function processUploadedFile(input: {
  filename: string;
  bytes: Buffer;
}) {
  const kind = detectFileKind(input.filename);

  return {
    kind,
    parseStatus: kind === "document" ? "ready" : "uploaded",
    extractedText:
      kind === "document" ? input.bytes.toString("utf8").slice(0, 5000) : "",
  };
}
