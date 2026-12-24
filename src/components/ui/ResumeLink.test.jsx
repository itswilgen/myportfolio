import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ResumeLink from "./ResumeLink";

describe("ResumeLink", () => {
  it("links to the resume file", () => {
    render(<ResumeLink href="/resume.pdf" className="btn-secondary" />);
    expect(screen.getByRole("link", { name: /resume/i })).toHaveAttribute("href", "/resume.pdf");
  });

  it("shows nothing when there is no resume file", () => {
    const { container } = render(<ResumeLink href="" className="btn-secondary" />);
    expect(container).toBeEmptyDOMElement();
  });
});
