import { expect, test } from "@playwright/test";

const origin = process.env.PHASE4_BROWSER_ORIGIN ?? "http://localhost:3010";

test("courses require a session", async ({ page }) => {
  await page.goto("/courses");
  await expect(page).toHaveURL(/\/sign-in$/);
});

test("manage a multilingual course and its lectures in the selected workspace", async ({ page }) => {
  test.skip(process.env.PHASE4_BROWSER !== "1", "requires local test services");
  test.setTimeout(75000);
  const username = process.env.PHASE4_TEST_USERNAME;
  const password = process.env.PHASE4_TEST_PASSWORD;
  if (!username || !password) throw new Error("Configure the test fixtures.");
  const stamp = Date.now().toString();
  const courseTitle = "Study اردو " + stamp;
  const workspace = "Library test " + stamp;

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(origin + "/courses");
  await page.getByRole("button", { name: "Continue to Keycloak" }).click();
  await page.locator("#username").fill(username);
  await page.locator("#password").fill(password);
  await page.locator("#kc-login").click();
  await expect(page.getByRole("heading", { name: "Workspaces" })).toBeVisible();

  const original = await page.locator("main strong").textContent();
  const workspaceForm = page.getByRole("heading", { name: "Create a private workspace" }).locator("..");
  await workspaceForm.getByLabel("Workspace name").fill(workspace);
  await workspaceForm.getByRole("button", { name: "Create workspace" }).click();
  const card = page.getByRole("article").filter({ has: page.getByRole("heading", { name: workspace, exact: true }) });
  await card.getByRole("button", { name: "Set active" }).click();
  await expect(page.locator("main strong")).toHaveText(workspace);
  await page.getByRole("link", { name: "Courses", exact: true }).click();
  await expect(page.getByText("No courses here yet.")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  const courseForm = page.getByRole("heading", { name: "Create course", exact: true }).locator("..");
  await courseForm.getByLabel("Title", { exact: true }).fill(courseTitle);
  await courseForm.getByLabel("Description (optional)").fill("Bilingual class");
  await courseForm.getByLabel("Preferred course language").selectOption("ur");
  await courseForm.getByLabel("Additional course language").selectOption("en");
  await courseForm.getByLabel("Output language").selectOption("en");
  await courseForm.getByRole("button", { name: "Create course", exact: true }).click();
  await expect(page.getByRole("heading", { name: courseTitle })).toBeVisible();
  await expect(page.getByText("No lectures here yet.")).toBeVisible();
  await expect(page.getByText(/Course languages.*اردو.*English/)).toBeVisible();
  const coursePath = new URL(page.url()).pathname;
  const lectureForm = page.getByRole("heading", { name: "Create lecture", exact: true }).locator("..");

  await lectureForm.getByLabel("Title", { exact: true }).fill("Lecture draft");
  await lectureForm.getByLabel("Lecture number / position").fill("2");
  await lectureForm.getByLabel("Lecture date (optional)").fill("2026-11-29");
  await lectureForm.getByRole("button", { name: "Create lecture", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Lecture draft" })).toBeVisible();
  const lecturePath = new URL(page.url()).pathname;
  await expect(page.locator("main p").filter({ hasText: /Lecture content languages.*اردو.*English/ })).toBeVisible();
  await page.getByText("Edit lecture", { exact: true }).click();
  const editing = page.locator("details[open]").filter({ has: page.getByText("Edit lecture", { exact: true }) });
  await editing.getByLabel("Title", { exact: true }).fill("Edited lecture");
  await editing.getByLabel("Lecture number / position").fill("1");
  await editing.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByRole("heading", { name: "Edited lecture" })).toBeVisible();
  await page.getByText("Delete lecture", { exact: true }).click();
  await expect(page.getByText("Restore is unavailable in this development version.")).toBeVisible();
  await page.getByText("Delete lecture", { exact: true }).click();
  await page.getByRole("link", { name: "Back to course", exact: true }).click();
  await expect(page.getByRole("link", { name: "1. Edited lecture" })).toBeVisible();
  await page.getByLabel("Search titles").fill("does not match");
  await page.getByRole("button", { name: "Apply" }).click();
  await expect(page.getByText("No titles match your search.")).toBeVisible();

  await page.goto(origin + lecturePath);
  await page.getByText("Delete lecture", { exact: true }).click();
  await page.getByLabel("I confirm this deletion").check();
  await page.getByRole("button", { name: "Confirm deletion" }).click();
  await expect(page.getByText("Removed from the library.")).toBeVisible();
  await expect(page.getByText("No lectures here yet.")).toBeVisible();

  await page.getByText("Edit course", { exact: true }).click();
  const courseEdit = page.locator("details[open]").filter({ has: page.getByText("Edit course", { exact: true }) });
  await courseEdit.getByLabel("Title", { exact: true }).fill(courseTitle + " archive");
  await courseEdit.getByLabel("Archive course").check();
  await courseEdit.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByRole("heading", { name: courseTitle + " archive" })).toBeVisible();
  await page.getByRole("link", { name: "Back to courses" }).click();
  await expect(page.getByRole("link", { name: courseTitle + " archive" })).toBeVisible();
  await page.getByRole("link", { name: "Active courses" }).click();
  await expect(page.getByText("No courses here yet.")).toBeVisible();

  await page.getByRole("link", { name: "Account", exact: true }).click();
  await page.getByLabel("App language").selectOption("ur");
  await page.getByRole("button", { name: "Save preferences" }).click();
  await expect(page.locator('main[lang="ur"][dir="rtl"]')).toBeVisible();
  await page.getByRole("link", { name: "کورسز", exact: true }).click();
  await expect(page.locator('main[lang="ur"][dir="rtl"]')).toBeVisible();
  await expect(page.getByRole("heading", { name: "کورسز", exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.getByRole("link", { name: "اکاؤنٹ", exact: true }).click();
  await page.getByLabel("ایپ کی زبان").selectOption("en");
  await page.getByRole("button", { name: "ترجیحات محفوظ کریں" }).click();
  await expect(page.locator('main[lang="en"][dir="ltr"]')).toBeVisible();

  await page.goto(origin + coursePath);
  await page.getByText("Delete course", { exact: true }).click();
  await page.getByLabel("I confirm this deletion").check();
  await page.getByRole("button", { name: "Confirm deletion" }).click();
  await expect(page.getByText("Removed from the library.")).toBeVisible();
  await page.goto(origin + coursePath);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();

  await page.goto(origin + "/workspaces");
  const old = page.getByRole("article").filter({ has: page.getByRole("heading", { name: original ?? "", exact: true }) });
  if (original && await old.getByRole("button", { name: "Set active" }).count() === 1) {
    await old.getByRole("button", { name: "Set active" }).click();
    await expect(page.locator("main strong")).toHaveText(original);
  }
  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page.getByText("You signed out.", { exact: true })).toBeVisible();
});
