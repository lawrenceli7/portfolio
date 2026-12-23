import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import Nav from "../layout/Nav";
import { matchingQueries } from "./setup";

const isDark = () => document.documentElement.classList.contains("dark");
const DARK_QUERY = "(prefers-color-scheme: dark)";

// The nav renders a mobile and a desktop toggle; CSS shows one of them.
const toggle = () =>
  screen.getAllByRole("button", { name: "Toggle color theme" })[0];

describe("color theme", () => {
  it("follows the system setting until the visitor chooses", () => {
    matchingQueries.add(DARK_QUERY);
    render(<Nav />);

    expect(isDark()).toBe(true);
    expect(window.localStorage.getItem("theme")).toBeNull();
  });

  it("saves the choice made with the toggle", async () => {
    render(<Nav />);
    await userEvent.click(toggle());

    expect(isDark()).toBe(true);
    expect(window.localStorage.getItem("theme")).toBe("dark");
  });

  it("prefers a saved choice over the system setting", () => {
    matchingQueries.add(DARK_QUERY);
    window.localStorage.setItem("theme", "light");
    render(<Nav />);

    expect(isDark()).toBe(false);
  });
});
