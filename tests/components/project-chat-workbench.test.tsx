import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { vi } from "vitest";
import { ProjectChatWorkbench } from "@/components/projects/project-chat-workbench";

const refresh = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    refresh,
    push: vi.fn(),
  }),
}));

describe("ProjectChatWorkbench", () => {
  it("creates a draft note and confirms it through the API", async () => {
    const fetchMock = vi
      .spyOn(global, "fetch")
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            ok: true,
            note: {
              id: "note_1",
              title: "Launch Plan Summary",
              content: "Summarize this plan.",
              status: "draft",
            },
          }),
          { status: 201 },
        ),
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            ok: true,
            note: { id: "note_1", status: "published" },
          }),
          { status: 200 },
        ),
      );

    render(
      <ProjectChatWorkbench projectId="proj_1" conversationId="conv_1" />,
    );

    fireEvent.change(screen.getByPlaceholderText("Message the project..."), {
      target: { value: "Summarize this plan." },
    });
    fireEvent.click(screen.getByRole("button", { name: "Create note draft" }));

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(
        "/api/notes/drafts",
        expect.objectContaining({
          method: "POST",
        }),
      );
    });

    fireEvent.click(screen.getByRole("button", { name: "Confirm and save" }));

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(
        "/api/notes/note_1/confirm",
        expect.objectContaining({
          method: "POST",
        }),
      );
      expect(screen.getByText("Saved to Notes")).toBeInTheDocument();
      expect(refresh).toHaveBeenCalled();
    });

    fetchMock.mockRestore();
  });
});
