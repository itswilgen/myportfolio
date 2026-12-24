import { readFileSync } from "node:fs";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { STACK_ROWS } from "../../data/skills";
import Skills from "./Skills";

const everyItem = STACK_ROWS.flat();

describe("moving stack logos", () => {
  it("has two rows that move in opposite directions", () => {
    const { container } = render(<Skills />);
    const directions = [...container.querySelectorAll(".ticker-row")].map((row) => row.dataset.direction);
    expect(directions).toEqual(["left", "right"]);
  });

  it("repeats each row exactly, so the loop has no seam", () => {
    const { container } = render(<Skills />);
    for (const row of container.querySelectorAll(".ticker-row")) {
      const groups = [...row.querySelectorAll(".ticker-group")];
      expect(groups.length).toBeGreaterThan(1);
      for (const group of groups) expect(group.innerHTML).toBe(groups[0].innerHTML);
    }
  });

  it("reads each logo name once to a screen reader", () => {
    render(<Skills />);
    const names = screen.getAllByRole("listitem").map((item) => item.textContent);
    expect(names).toEqual(everyItem.map((item) => item.name));
    expect(new Set(names).size).toBe(names.length);
  });

  it("shows only the chosen stack", () => {
    expect(everyItem.map((item) => item.name)).toEqual([
      "JavaScript", "React", "TypeScript", "Tailwind CSS", "Laravel", "Node.js",
      "Git", "GitHub", "XAMPP", "PostgreSQL", "Supabase", "Codex", "Claude",
    ]);
    const drawings = readFileSync("public/stack-logos.svg", "utf8").match(/<symbol /g);
    expect(drawings).toHaveLength(everyItem.length);
  });

  it("lines up with the heading above it", () => {
    const { container } = render(<Skills />);
    expect(container.querySelector(".ticker").closest(".section-container")).not.toBeNull();
  });

  it("has a drawing for every logo", () => {
    const sprite = readFileSync("public/stack-logos.svg", "utf8");
    const missing = everyItem.filter((item) => !sprite.includes(`id="${item.id}"`));
    expect(missing).toEqual([]);
  });

  it("has no play or pause button", () => {
    render(<Skills />);
    expect(screen.queryAllByRole("button")).toEqual([]);
  });

  it("shows no skill percentages", () => {
    const { container } = render(<Skills />);
    expect(container.textContent).not.toMatch(/\d%/);
    expect(within(container).queryAllByRole("tab")).toEqual([]);
  });
});
