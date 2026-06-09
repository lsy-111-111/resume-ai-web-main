import { defineConfig, devices } from "@playwright/test";

const e2eBaseUrl = "http://127.0.0.1:3011";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: false,
  workers: 1,
  timeout: 90_000,
  expect: {
    timeout: 15_000
  },
  reporter: [["list"]],
  use: {
    baseURL: e2eBaseUrl,
    trace: "on-first-retry"
  },
  webServer: {
    command: "node node_modules/next/dist/bin/next dev --hostname 127.0.0.1 --port 3011",
    url: e2eBaseUrl,
    env: {
      AI_API_KEY: "",
      AI_MODEL: "mock",
      AI_PROVIDER: "mock",
      NEXT_PUBLIC_SITE_URL: e2eBaseUrl
    },
    reuseExistingServer: false,
    timeout: 120_000
  },
  projects: [
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"] }
    },
    {
      name: "mobile",
      use: { ...devices["Pixel 5"] }
    }
  ]
});
