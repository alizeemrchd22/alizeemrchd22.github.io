import { defineConfig, devices } from "@playwright/test";

// Les tests tournent contre le site construit (`astro preview`), pas le serveur
// de dev : c'est ce qui sera réellement déployé.
export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: "http://localhost:4321",
    trace: "on-first-retry",
  },
  // Un seul profil : le mobile, puisque c'est ce que ces tests protègent.
  // Gabarit iPhone 13 mais moteur Chromium : les bugs visés (débordement,
  // cibles tactiles) sont des bugs de mise en page, et la CI reste rapide.
  projects: [
    {
      name: "mobile",
      use: { ...devices["iPhone 13"], browserName: "chromium", defaultBrowserType: "chromium" },
    },
  ],
  webServer: {
    command: "npm run build && npm run preview -- --port 4321",
    url: "http://localhost:4321",
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
