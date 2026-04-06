import { defineConfig, devices } from "@playwright/test";
import { env } from "./env";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!env.CI,
  retries: env.CI ? 2 : 0,
  reporter: "html",
  use: {
    baseURL: env.BASE_URL,
    trace: "on-first-retry",
  },

  projects: [
    // ── Auth setup (runs once, not retried across browsers) ──────────────
    {
      name: "setup:admin",
      testMatch: "**/setup/admin.setup.ts",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "setup:user",
      testMatch: "**/setup/user.setup.ts",
      use: { ...devices["Desktop Chrome"] },
    },

    // ── Admin UI tests (cross-browser, pre-authenticated) ────────────────
    {
      name: "admin-chromium",
      testMatch: "**/ui/admin/**/*.spec.ts",
      use: { ...devices["Desktop Chrome"], storageState: ".auth/admin.json" },
      dependencies: ["setup:admin"],
    },
    {
      name: "admin-firefox",
      testMatch: "**/ui/admin/**/*.spec.ts",
      use: { ...devices["Desktop Firefox"], storageState: ".auth/admin.json" },
      dependencies: ["setup:admin"],
    },
    // {
    //   name: "admin-webkit",
    //   testMatch: "**/ui/admin/**/*.spec.ts",
    //   use: { ...devices["Desktop Safari"], storageState: ".auth/admin.json" },
    //   dependencies: ["setup:admin"],
    // },

    // ── User UI tests (cross-browser, pre-authenticated) ─────────────────
    {
      name: "user-chromium",
      testMatch: "**/ui/user/**/*.spec.ts",
      use: { ...devices["Desktop Chrome"], storageState: ".auth/user.json" },
      dependencies: ["setup:user"],
    },
    {
      name: "user-firefox",
      testMatch: "**/ui/user/**/*.spec.ts",
      use: { ...devices["Desktop Firefox"], storageState: ".auth/user.json" },
      dependencies: ["setup:user"],
    },
    // {
    //   name: "user-webkit",
    //   testMatch: "**/ui/user/**/*.spec.ts",
    //   use: { ...devices["Desktop Safari"], storageState: ".auth/user.json" },
    //   dependencies: ["setup:user"],
    // },

    // ── Auth UI tests (tests the login flow itself — no pre-auth) ────────
    {
      name: "auth-chromium",
      testMatch: "**/ui/auth/**/*.spec.ts",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "auth-firefox",
      testMatch: "**/ui/auth/**/*.spec.ts",
      use: { ...devices["Desktop Firefox"] },
    },
    // {
    //   name: "auth-webkit",
    //   testMatch: "**/ui/auth/**/*.spec.ts",
    //   use: { ...devices["Desktop Safari"] },
    // },

    // ── API tests (no browser auth needed) ───────────────────────────────
    {
      name: "api",
      testMatch: "**/api/**/*.spec.ts",
    },
  ],
});
