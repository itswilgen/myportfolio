// @vitest-environment node
import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { RESUME_FILE } from "../constants/theme";

const html = readFileSync("index.html", "utf8");
const vercel = JSON.parse(readFileSync("vercel.json", "utf8"));
const meta = (name) => html.match(new RegExp(`<meta\\s+(?:property|name)="${name}"\\s+content="([^"]+)"`))?.[1];
const pngSize = (file) => {
  const bytes = readFileSync(file);
  expect(bytes.subarray(1, 4).toString()).toBe("PNG");
  return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)];
};

describe("share picture and icons", () => {
  it("has a 1200 by 630 share picture with a full web address", () => {
    const url = new URL(meta("og:image"));
    expect(url.protocol).toBe("https:");
    expect(pngSize(`public${url.pathname}`)).toEqual([1200, 630]);
    expect(meta("og:image:alt")).toBeTruthy();
    expect(meta("twitter:card")).toBe("summary_large_image");
  });

  it("has every icon that the page asks for", () => {
    const icons = [...html.matchAll(/<link[^>]+rel="(?:icon|apple-touch-icon)"[^>]*>/g)].map(([tag]) => tag.match(/href="([^"]+)"/)[1]);
    expect(icons.length).toBeGreaterThanOrEqual(2);
    expect(icons.filter((icon) => !existsSync(`public${icon}`))).toEqual([]);
  });

  it("points to a resume file that exists, or to none", () => {
    if (RESUME_FILE) expect(existsSync(`public${RESUME_FILE}`)).toBe(true);
    else expect(RESUME_FILE).toBe("");
  });
});

describe("security headers", () => {
  const headers = Object.fromEntries(
    (vercel.headers ?? []).filter((rule) => rule.source === "/(.*)").flatMap((rule) => rule.headers).map(({ key, value }) => [key, value]),
  );

  it("sends the basic protections on every page", () => {
    expect(headers["X-Content-Type-Options"]).toBe("nosniff");
    expect(headers["Referrer-Policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["Permissions-Policy"]).toContain("camera=()");
  });

  it("allows scripts from this site only", () => {
    const policy = headers["Content-Security-Policy"] ?? "";
    expect(policy).toContain("script-src 'self';");
    expect(policy).toContain("frame-ancestors 'none'");
    expect(policy).toContain("object-src 'none'");
    expect(policy).not.toContain("unsafe-eval");
    // An inline script would be blocked by this policy.
    expect(html).not.toMatch(/<script>/);
  });
});
