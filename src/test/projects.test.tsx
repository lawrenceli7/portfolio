import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import projectIcons from "../data/projectIcons";
import projects from "../data/projects";
import skills from "../data/skills";
import skillsIcons from "../data/skillsIcons";
import Project from "../pages/Project";

describe("projects", () => {
  it("links every project to its code", () => {
    render(<Project />);

    for (const { title, link } of projects) {
      expect(
        screen.getByRole("link", { name: `${title} on GitHub` }),
      ).toHaveAttribute("href", link);
    }
  });

  it("offers a live demo only when it differs from the code link", () => {
    render(<Project />);

    for (const { title, link, production } of projects) {
      const demo = screen.queryByRole("link", { name: `${title} live demo` });
      if (production === link) expect(demo).not.toBeInTheDocument();
      else expect(demo).toHaveAttribute("href", production);
    }
  });
});

describe("data", () => {
  it("has an icon for every project technology", () => {
    const missing = projects
      .flatMap((project) => project.stack)
      .filter((name) => !projectIcons[name]);

    expect(missing).toEqual([]);
  });

  it("has an icon for every skill", () => {
    const missing = skills
      .flatMap((group) => Object.values(group).flat())
      .filter((name) => !skillsIcons[name]);

    expect(missing).toEqual([]);
  });
});
