import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import About from "../pages/About";

describe("About tabs", () => {
  it("starts on the introduction", () => {
    render(<About />);

    expect(screen.getByRole("button", { name: "Me" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByText(/front-end focused/i)).toBeInTheDocument();
  });

  it.each([
    ["Education", "Wentworth Institute of Technology"],
    ["Experience", "BU Spark! ~ Internship"],
    ["Skills", "PostgreSQL"],
  ])("shows the %s panel", async (tab, content) => {
    render(<About />);
    await userEvent.click(screen.getByRole("button", { name: tab }));

    expect(await screen.findByText(content)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: tab })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });
});
