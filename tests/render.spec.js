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

function description(page) {
  return page.locator('meta[name="description"]').getAttribute("content").then((c) => c ?? "");
}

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
    expect((await page.title()).trim(), "tab title").not.toBe("");
    expect((await description(page)).trim(), "meta description").not.toBe("");

    if (route === "/academy") {
      expect(new URL(page.url()).pathname).toBe("/learn");
    }
  });
}

test("each page sets its own tab title and description", async ({ page }) => {
  // In-app moves, not fresh loads: every load starts from the index.html title,
  // so only moving between pages shows a title left over from the page before.
  // /academy is left out because it redirects to /learn and shares its title.
  const visited = [];
  let previous = "";
  await page.goto("/", { waitUntil: "networkidle" });
  for (const route of routes.filter((r) => r !== "/academy")) {
    if (route !== "/") {
      await page.evaluate((path) => {
        history.pushState({}, "", path);
        dispatchEvent(new PopStateEvent("popstate"));
      }, route);
    }
    await expect.poll(() => page.title(), { message: `tab title changes on ${route}` }).not.toBe(previous);
    previous = await page.title();
    visited.push({ route, title: previous, description: await description(page) });
  }
  const shared = (key) =>
    visited
      .filter((v, i) => visited.findIndex((w) => w[key] === v[key]) !== i)
      .map((v) => `${v.route}: ${v[key]}`);
  expect(shared("title"), "routes sharing a tab title").toEqual([]);
  expect(shared("description"), "routes sharing a description").toEqual([]);
});
