import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import ProjectCoverflow from "./ProjectCoverflow";

const projects = ["One", "Two", "Three", "Four", "Five"].map((title) => ({
  id: title.toLowerCase(), title, tags: [], status: "Live", demo: `https://example.com/${title}`,
}));
const slides = () => [...document.querySelectorAll('[aria-roledescription="slide"]')];
const inFront = () => slides().filter((slide) => !slide.querySelector("[inert]")).map((slide) => slide.querySelector("h3").textContent);
const track = () => document.querySelector(".coverflow-track");
const button = (name) => screen.getByRole("button", { name });

describe("project coverflow", () => {
  beforeEach(() => render(<MemoryRouter><ProjectCoverflow projects={projects} /></MemoryRouter>));

  it("opens with the first project in front and covers on both sides", () => {
    expect(slides().map((slide) => slide.querySelector("h3").textContent)).toEqual(["Five", "Three", "One", "Two", "Four"]);
    expect(inFront()).toEqual(["One"]);
    expect(screen.getByText("3 of 5")).toBeInTheDocument();
  });

  it("moves with the buttons and stops at both ends", () => {
    fireEvent.click(button("Next project"));
    expect(inFront()).toEqual(["Two"]);
    fireEvent.click(button("Next project"));
    expect(button("Next project")).toHaveAttribute("aria-disabled", "true");
    for (let i = 0; i < 4; i += 1) fireEvent.click(button("Previous project"));
    expect(inFront()).toEqual(["Five"]);
    expect(button("Previous project")).toHaveAttribute("aria-disabled", "true");
  });

  it("moves with the arrow, Home and End keys", () => {
    const region = screen.getByRole("region", { name: "Projects" });
    fireEvent.keyDown(region, { key: "ArrowLeft" });
    expect(inFront()).toEqual(["Three"]);
    fireEvent.keyDown(region, { key: "End" });
    expect(inFront()).toEqual(["Four"]);
    fireEvent.keyDown(region, { key: "Home" });
    expect(inFront()).toEqual(["Five"]);
  });

  it("brings a side cover to the front when it is clicked", () => {
    fireEvent.click(slides()[4]);
    expect(inFront()).toEqual(["Four"]);
  });

  it("moves with a swipe and does not open a link by accident", () => {
    fireEvent.pointerDown(track(), { clientX: 300, button: 0 });
    fireEvent.pointerMove(track(), { clientX: 220 });
    fireEvent.pointerUp(track(), { clientX: 220 });
    expect(inFront()).toEqual(["Two"]);
    const link = slides()[3].querySelector('a[href^="https://example.com"]');
    expect(fireEvent.click(link)).toBe(false);
    fireEvent.pointerDown(track(), { clientX: 300, button: 0 });
    fireEvent.pointerUp(track(), { clientX: 300 });
    expect(fireEvent.click(link)).toBe(true);
  });

  describe("side swipe on a trackpad", () => {
    beforeEach(() => vi.useFakeTimers());
    afterEach(() => vi.useRealTimers());
    const swipe = (deltaX, deltaY = 0) => fireEvent.wheel(track(), { deltaX, deltaY });
    const letGo = () => act(() => vi.advanceTimersByTime(300));

    it("moves one project with a short swipe, in both directions", () => {
      expect(swipe(60)).toBe(false); // false: the browser must not go back or forward a page
      letGo();
      expect(inFront()).toEqual(["Two"]);
      swipe(-60);
      letGo();
      expect(inFront()).toEqual(["One"]);
    });

    it("moves further with a long swipe and stops at the last project", () => {
      for (let i = 0; i < 30; i += 1) swipe(100);
      letGo();
      expect(inFront()).toEqual(["Four"]);
      expect(slides()[4].style.transform).toContain("rotateY(0deg)");
    });

    it("leaves normal up and down scrolling alone", () => {
      expect(swipe(4, 80)).toBe(true);
      letGo();
      expect(inFront()).toEqual(["One"]);
    });
  });

  it("does not pull the covers far past the first or last project", () => {
    fireEvent.keyDown(screen.getByRole("region", { name: "Projects" }), { key: "End" });
    fireEvent.pointerDown(track(), { clientX: 900, button: 0 });
    fireEvent.pointerMove(track(), { clientX: 100 });
    const moved = Math.abs(Number(slides()[4].style.transform.match(/translate3d\((-?[\d.]+)%/)[1]));
    expect(moved).toBeGreaterThan(0);
    expect(moved).toBeLessThan(30);
  });

  it("lets keyboard and screen reader users reach only the front project", () => {
    expect(slides().filter((slide) => slide.getAttribute("aria-hidden") === "true")).toHaveLength(4);
  });
});
