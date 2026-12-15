import { expect, test } from "@playwright/test";

test("la app y la API responden", async ({ page, request }) => {
  expect((await request.get("/api/health")).ok()).toBe(true);
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Cerca" })).toBeVisible();
});
