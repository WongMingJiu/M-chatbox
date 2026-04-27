import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { vi } from "vitest";
import { ContextPanel } from "@/components/projects/context-panel";

const refresh = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    refresh,
    push: vi.fn(),
  }),
}));

describe("ContextPanel", () => {
  it("uploads a file through the API and refreshes the project page", async () => {
    const fetchMock = vi.spyOn(global, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({
          ok: true,
          file: {
            id: "file_1",
            name: "brief.txt",
          },
        }),
        { status: 201 },
      ),
    );

    render(
      <ContextPanel
        projectId="proj_1"
        notes={[]}
        files={[]}
      />,
    );

    const file = new File(["hello"], "brief.txt", { type: "text/plain" });
    const input = screen.getByLabelText("Upload file") as HTMLInputElement;
    fireEvent.change(input, {
      target: { files: [file] },
    });

    fireEvent.click(screen.getByRole("button", { name: "Upload file" }));

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(
        "/api/files",
        expect.objectContaining({
          method: "POST",
        }),
      );
      expect(refresh).toHaveBeenCalled();
    });

    fetchMock.mockRestore();
  });
});
