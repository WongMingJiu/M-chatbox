import React from "react";
import { render, screen } from "@testing-library/react";
import HomePage from "@/app/page";

describe("HomePage", () => {
  it("shows the AI workspace landing value prop", () => {
    render(<HomePage />);
    expect(
      screen.getByRole("heading", { name: "AI Workspace" })
    ).toBeInTheDocument();
    expect(
      screen.getByText("Resume recent conversations across your projects.")
    ).toBeInTheDocument();
  });
});
