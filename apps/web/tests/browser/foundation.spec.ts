import { expect, test } from "@playwright/test";

test("foundation navigation is real and product features are not simulated", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "AI Learning Companion", exact: true })).toBeVisible();
  await expect(page.getByText("Public browsing requires no account.", { exact: false })).toBeVisible();
  await expect(page.getByRole("button", { name: /record|sign in|generate|upload/i })).toHaveCount(0);
  await page.getByRole("link", { name: "Read foundation notes" }).click();
  await expect(page).toHaveURL(/\/foundation$/);
  await expect(page.getByRole("heading", { name: "Foundation notes", exact: true })).toBeVisible();
  await page.getByRole("link", { name: "Return to overview" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  expect(errors).toEqual([]);
});

test("mobile layout, Urdu direction and not-found recovery", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator('main [lang="ur"][dir="rtl"]')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.screenshot({ path: "test-results/foundation-mobile.png", fullPage: true });
  await page.setViewportSize({ width: 1440, height: 1100 });
  await page.screenshot({ path: "test-results/foundation-desktop.png", fullPage: true });
  const response = await page.goto("/not-an-implemented-route");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
});
