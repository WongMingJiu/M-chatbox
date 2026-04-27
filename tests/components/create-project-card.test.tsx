import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { vi } from "vitest";
import { CreateProjectCard } from "@/components/workspace/create-project-card";

const push = vi.fn();
const refresh = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push,
    refresh,
  }),
}));

describe("CreateProjectCard", () => {
  it("creates a project through the API and navigates to the project page", async () => {
    const fetchMock = vi
      .spyOn(global, "fetch")
      .mockResolvedValue(
        new Response(
          JSON.stringify({
            ok: true,
            project: { id: "proj_real_1" },
          }),
          { status: 201 },
        ),
      );

    render(<CreateProjectCard />);

    fireEvent.click(screen.getByRole("button", { name: "New Project" }));
    fireEvent.change(screen.getByLabelText("Project name"), {
      target: { value: "Launch Plan" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Create project" }));

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(
        "/api/projects",
        expect.objectContaining({
          method: "POST",
        }),
      );
      expect(push).toHaveBeenCalledWith("/projects/proj_real_1");
    });

    fetchMock.mockRestore();
  });
});
