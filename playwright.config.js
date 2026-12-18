import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  reporter: "list",
  // A page that renders only some of the time is a defect to look at, not to retry.
  retries: 0,
  use: {
    baseURL: "http://localhost:4173",
  },
  projects: [
    {
      name: "chrome",
      // The installed Google Chrome, so no browser download is needed.
      use: { channel: "chrome", headless: true },
    },
  ],
  webServer: {
    // --strictPort fails loudly if 4173 is taken instead of moving to another port.
    command: "npm run build && npm run preview -- --port 4173 --strictPort",
    url: "http://localhost:4173",
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
