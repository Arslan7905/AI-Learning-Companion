import { expect, test, type Page } from "@playwright/test";

const enabled = process.env.PHASE4_BROWSER === "1";
const origin = process.env.PHASE4_BROWSER_ORIGIN ?? "http://localhost:3010";

function fixture(key: "USERNAME" | "PASSWORD") {
  const value = process.env["PHASE4_TEST_" + key];
  if (!value) throw new Error("Configure the local test account fixture.");
  return value;
}

async function startSignIn(page: Page) {
  await page.getByRole("button", { name: "Continue to Keycloak" }).click();
  await expect(page.locator("#username")).toBeVisible();
  await expect(page.getByRole("link", { name: "Register" })).toHaveCount(0);
}

async function signIn(page: Page, password: string) {
  await page.locator("#username").fill(fixture("USERNAME"));
  await page.locator("#password").fill(password);
  await page.locator("#kc-login").click();
}

test("anonymous routes are protected and cross-origin sign-in is denied", async ({ page, request }) => {
  await page.goto("/account");
  await expect(page).toHaveURL(/\/sign-in$/);
  await page.goto("/workspaces");
  await expect(page).toHaveURL(/\/sign-in$/);
  if (enabled) {
    const denied = await request.post(origin + "/auth/sign-in", { headers: { origin: "http://example.invalid" } });
    expect(denied.status()).toBe(403);
  }
});

test("Keycloak sign-in, secure persistence, private workspaces, preferences and sign-out", async ({ page, context }) => {
  test.skip(!enabled, "requires the approved local Keycloak and PostgreSQL fixtures");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(origin + "/workspaces");
  await startSignIn(page);
  await signIn(page, "invalid-local-fixture");
  await expect(page.getByText(/invalid username or password/i)).toBeVisible();
  await signIn(page, fixture("PASSWORD"));
  await expect(page.getByRole("heading", { name: "Workspaces", exact: true })).toBeVisible();
  const cookie = (await context.cookies(origin)).find((entry) => entry.name === "__Host-companion-session");
  if (!cookie) throw new Error("Secure session cookie was not set.");
  expect(cookie.httpOnly && cookie.secure && cookie.sameSite === "Lax" && cookie.expires > 0).toBe(true);
  expect(await page.evaluate(() => document.cookie.includes("__Host-companion-session"))).toBe(false);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

  const name = "Browser اردو " + Date.now();
  const form = page.getByRole("heading", { name: "Create a private workspace" }).locator("..");
  await form.getByLabel("Workspace name").fill("   ");
  await form.getByRole("button", { name: "Create workspace" }).click();
  await expect(form.getByRole("alert")).toBeVisible();
  await form.getByLabel("Workspace name").fill(name);
  await form.getByRole("button", { name: "Create workspace" }).click();
  await expect(page.getByText("Workspace created.")).toBeVisible();
  const workspace = page.getByRole("article").filter({ has: page.getByRole("heading", { name, exact: true }) });
  await workspace.getByRole("button", { name: "Set active" }).click();
  await expect(page.locator("main strong")).toHaveText(name);
  await workspace.getByText("Rename workspace").click();
  await workspace.getByLabel("Workspace name").fill(name + " revised");
  await workspace.getByRole("button", { name: "Save name" }).click();
  await expect(page.getByRole("heading", { name: name + " revised" })).toBeVisible();
  await page.reload();
  await expect(page.locator("main strong")).toHaveText(name + " revised");

  await page.getByRole("link", { name: "Account", exact: true }).click();
  await page.getByLabel("Timezone", { exact: true }).fill("Invalid/Zone");
  await page.getByRole("button", { name: "Save preferences" }).click();
  await expect(page.getByRole("main").getByRole("alert")).toContainText("IANA timezone");
  await page.getByLabel("Timezone", { exact: true }).fill("Asia/Karachi");
  await page.getByLabel("App language").selectOption("ur");
  await page.getByRole("button", { name: "Save preferences" }).click();
  await expect(page.locator('main[lang="ur"][dir="rtl"]')).toBeVisible();
  await expect(page.getByRole("heading", { name: "اکاؤنٹ", exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.getByLabel("ایپ کی زبان").selectOption("en");
  await page.getByRole("button", { name: "ترجیحات محفوظ کریں" }).click();
  await expect(page.locator('main[lang="en"][dir="ltr"]')).toBeVisible();
  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page.getByText("You signed out.", { exact: true })).toBeVisible();
  await page.goto(origin + "/account");
  await expect(page).toHaveURL(/\/sign-in$/);
});
