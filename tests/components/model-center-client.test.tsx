import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { vi } from "vitest";
import { ModelCenterClient } from "@/components/settings/model-center-client";

const refresh = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    refresh,
    push: vi.fn(),
  }),
}));

describe("ModelCenterClient", () => {
  it("creates a provider and then a credential through the API", async () => {
    const fetchMock = vi
      .spyOn(global, "fetch")
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            ok: true,
            provider: {
              id: "prov_1",
              name: "OpenAI",
              type: "openai",
            },
          }),
          { status: 201 },
        ),
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            ok: true,
            credential: {
              id: "cred_1",
              providerId: "prov_1",
              displayName: "Primary Key",
            },
          }),
          { status: 201 },
        ),
      );

    render(<ModelCenterClient providers={[]} />);

    fireEvent.change(screen.getByLabelText("Provider name"), {
      target: { value: "OpenAI" },
    });
    fireEvent.change(screen.getByLabelText("Provider type"), {
      target: { value: "openai" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Add provider" }));

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(
        "/api/providers",
        expect.objectContaining({ method: "POST" }),
      );
    });

    fireEvent.change(screen.getByLabelText("Credential name"), {
      target: { value: "Primary Key" },
    });
    fireEvent.change(screen.getByLabelText("API key"), {
      target: { value: "sk-test-123" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Save credential" }));

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(
        "/api/providers/prov_1/credentials",
        expect.objectContaining({ method: "POST" }),
      );
      expect(refresh).toHaveBeenCalled();
    });

    fetchMock.mockRestore();
  });
});
