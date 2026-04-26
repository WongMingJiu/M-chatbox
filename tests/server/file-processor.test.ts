import { describe, expect, it } from "vitest";
import { detectFileKind } from "@/server/files/file-types";

describe("detectFileKind", () => {
  it("classifies documents and multimedia separately", () => {
    expect(detectFileKind("brief.pdf")).toBe("document");
    expect(detectFileKind("image.png")).toBe("image");
    expect(detectFileKind("voice.mp3")).toBe("audio");
    expect(detectFileKind("demo.mp4")).toBe("video");
  });
});
