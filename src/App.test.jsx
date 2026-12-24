import { fireEvent, screen, within } from "@testing-library/react";
import { beforeAll, describe, expect, it } from "vitest";
import { NAV_LINKS } from "./constants/theme";
import { DEFAULT_PROFILE } from "./data/profile";
import { renderApp } from "./test/renderApp";
import { getSectionId } from "./utils/scrollTo";

// Load the page code first, so a busy computer does not use up a test's own time.
beforeAll(
  () =>
    Promise.all([
      import("./layouts/MainLayout"),
      import("./pages/Home"),
      import("./pages/ProjectDetail"),
      import("./pages/admin/AdminRoot"),
      import("./pages/admin/AdminLogin"),
      import("./layouts/AdminLayout"),
      import("./components/admin/ProtectedRoute"),
      import("./pages/admin/Dashboard"),
    ]),
  60_000,
);

const waitForPage = { timeout: 10_000 };
const homeHeading = () => screen.findByRole("heading", { level: 1, name: /building useful/i }, waitForPage);

describe("public pages while the database is down", () => {
  it.each([
    ["ayos", "AYOS"],
    ["dalei-reservation", "Da'Lei Pickleball Courts"],
    ["cls-website", "CLS Website"],
    ["sanina", "SANINA"],
    ["tanaw-coffee", "Tanaw Coffee"],
    ["aquafill", "AquaFill"],
    ["petron-inventory", "Petron Inventory"],
  ])("opens /projects/%s", async (slug, title) => {
    renderApp(`/projects/${slug}`);
    expect(await screen.findByRole("heading", { level: 1, name: title }, waitForPage)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Technology stack" })).toBeInTheDocument();
    expect(fetch).not.toHaveBeenCalled();
  });

  it("tells each project's story only once", async () => {
    const { container } = renderApp("/projects/aquafill");
    await screen.findByRole("heading", { level: 1, name: "AquaFill" }, waitForPage);
    const texts = [...container.querySelectorAll(".detail-section p")].map((p) => p.textContent);
    expect(new Set(texts).size).toBe(texts.length);
  });

  it("says so when a project does not exist", async () => {
    renderApp("/projects/no-such-project");
    expect(await screen.findByText("Project not found", {}, waitForPage)).toBeInTheDocument();
  });

  it("lists the projects on the homepage without asking the database", async () => {
    renderApp("/");
    await homeHeading();
    // Only the project in front is open to screen readers; the side covers are hidden from them.
    expect(screen.getByRole("heading", { name: "AYOS" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "AquaFill", hidden: true })).toBeInTheDocument();
    expect(fetch).not.toHaveBeenCalled();
  });

  it("still sends a visitor from /admin to the sign-in page", async () => {
    renderApp("/admin");
    expect(await screen.findByRole("heading", { name: "Admin sign in" }, waitForPage)).toBeInTheDocument();
  });
});

describe("homepage content", () => {
  it("has no empty or client-only sections", async () => {
    const { container } = renderApp("/");
    await homeHeading();
    expect(container.querySelector("#certificates")).toBeNull();
    expect(container.querySelector("#client-trust")).toBeNull();
  });

  it("has a section for every menu link", async () => {
    const { container } = renderApp("/");
    await homeHeading();
    const missing = NAV_LINKS.map(getSectionId).filter((id) => !container.querySelector(`#${id}`));
    expect(missing).toEqual([]);
    expect(NAV_LINKS).not.toContain("Certificates");
    expect(NAV_LINKS).not.toContain("Client Trust");
  });

  it("has no About section or menu link", async () => {
    const { container } = renderApp("/");
    await homeHeading();
    expect(container.querySelector("#about")).toBeNull();
    expect(NAV_LINKS).not.toContain("About");
  });

  it("puts the moving logos right after the hero", async () => {
    const { container } = renderApp("/");
    await homeHeading();
    expect(container.querySelector("#home").nextElementSibling.id).toBe("skills");
  });

  it("puts AYOS in the middle of the coverflow, each project with a cover photo", async () => {
    const { container } = renderApp("/");
    await homeHeading();
    const cards = [...container.querySelectorAll(".project-card")];
    expect(cards.map((card) => card.querySelector("h3").textContent)).toEqual([
      "Petron Inventory", "Tanaw Coffee", "CLS Website", "AYOS", "Da'Lei Pickleball Courts", "SANINA", "AquaFill",
    ]);
    expect(cards.every((card) => card.querySelector("img")?.alt)).toBe(true);
  });

  it("shows SANINA as in development", async () => {
    renderApp("/");
    await homeHeading();
    const card = screen.getByRole("heading", { name: "SANINA", hidden: true }).closest("article");
    expect(within(card).getByText("In Development")).toBeInTheDocument();
  });

  it("puts the first match in front when the projects are filtered", async () => {
    const { container } = renderApp("/");
    await homeHeading();
    fireEvent.click(screen.getByRole("button", { name: "In Development" }));
    expect([...container.querySelectorAll(".project-card h3")].map((title) => title.textContent)).toEqual(["SANINA"]);
    fireEvent.click(screen.getByRole("button", { name: "All" }));
    expect(screen.getByRole("heading", { level: 3, name: "AYOS" })).toBeInTheDocument();
  });

  it.each(["Da'Lei Pickleball Courts", "Petron Inventory", "SANINA"])("has no live link on %s while there is no site to open", async (title) => {
    renderApp("/");
    await homeHeading();
    const card = screen.getByRole("heading", { name: title, hidden: true }).closest("article");
    expect(within(card).queryByRole("link", { name: /live demo/i, hidden: true })).toBeNull();
  });

  it("does not show Whisper while its links are broken", async () => {
    renderApp("/");
    await homeHeading();
    expect(screen.queryByRole("heading", { name: "Whisper", hidden: true })).toBeNull();
  });

  it("does not open the Whisper page", async () => {
    renderApp("/projects/whisper");
    expect(await screen.findByText("Project not found", {}, waitForPage)).toBeInTheDocument();
  });

  it("shows resume links only when there is a resume file", async () => {
    const { container } = renderApp("/");
    await homeHeading();
    const count = (id) => within(container.querySelector(id)).queryAllByRole("link", { name: /resume/i }).length;
    const expected = DEFAULT_PROFILE.resumeUrl ? 1 : 0;
    expect([count("#home"), count("#contact")]).toEqual([expected, expected]);
  });
});
