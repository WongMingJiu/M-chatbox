import { describe, expect, it } from "vitest";
import { decryptSecret, encryptSecret } from "@/lib/crypto";

describe("provider credentials", () => {
  it("round-trips encrypted api keys", () => {
    process.env.ENCRYPTION_KEY =
      "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef";

    const encrypted = encryptSecret("sk-test-123");

    expect(encrypted).not.toBe("sk-test-123");
    expect(decryptSecret(encrypted)).toBe("sk-test-123");
  });
});
