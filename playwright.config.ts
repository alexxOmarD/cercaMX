import { defineConfig } from "@playwright/test";

// E2E contra la app servida por wrangler dev (API + web/dist). Cada feature agrega e2e/<f>.spec.ts.
export default defineConfig({
  testDir: "e2e",
  timeout: 30_000,
  use: { baseURL: process.env.BASE_URL ?? "http://localhost:8787" },
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: "npm run build && npm run db:migrate:local && npm run dev:api",
        url: "http://localhost:8787/api/health",
        reuseExistingServer: true,
        timeout: 120_000,
      },
});
