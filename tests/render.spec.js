import { readFileSync } from "node:fs";
import { test, expect } from "@playwright/test";
import { posts } from "../src/data/siteData.js";

// pages.js is read as text because it imports "./siteData" without an
// extension, which Node's module loader refuses outside Vite.
const pagesSource = readFileSync(new URL("../src/data/pages.js", import.meta.url), "utf8");
const dataPaths = [...pagesSource.matchAll(/path: "(\/[^"]*)"/g)].map((m) => m[1]);

const routes = [
  "/",
  "/about",
  "/services",
  "/blog",
  "/contact",
  ...dataPaths,
  ...posts.map((post) => `/blog/${post.slug}`),
  "/academy",
  "/no-such-page-render-check",
];

test("route list was built from the source", () => {
  // Guards against a broken pattern passing by checking nothing.
  expect(dataPaths.length).toBeGreaterThanOrEqual(6);
});

for (const route of routes) {
  test(`renders ${route}`, async ({ page }) => {
    const errors = [];
    page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(`console: ${message.text()}`);
    });

    await page.goto(route, { waitUntil: "networkidle" });

    // Errors first: a crash also empties the page, and the error is the useful message.
    expect(errors, errors.join("\n")).toEqual([]);
    const main = page.locator("main");
    await expect(main).toBeVisible();
    expect((await main.innerText()).trim(), "main has text").not.toBe("");
    expect(await page.locator("h1").count(), "at least one h1").toBeGreaterThanOrEqual(1);

    if (route === "/academy") {
      expect(new URL(page.url()).pathname).toBe("/learn");
    }
  });
}
