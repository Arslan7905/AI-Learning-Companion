import { expect, test, type Page } from "@playwright/test";

const origin = process.env.PHASE4_BROWSER_ORIGIN ?? "http://localhost:3010";

test.use({ launchOptions: { args: ["--use-fake-device-for-media-stream"] } });

async function signIn(page: Page, fixture: "TEST" | "OTHER") {
  const username = process.env["PHASE4_" + fixture + "_USERNAME"];
  const password = process.env["PHASE4_" + fixture + "_PASSWORD"];
  if (!username || !password) throw new Error("Configure both local test accounts.");
  await page.goto(origin + "/workspaces");
  await page.getByRole("button", { name: "Continue to Keycloak" }).click();
  await page.locator("#username").fill(username);
  await page.locator("#password").fill(password);
  await page.locator("#kc-login").click();
  await expect(page.getByRole("heading", { name: "Workspaces", exact: true })).toBeVisible();
}

async function createLecture(page: Page, title: string) {
  await page.getByRole("link", { name: "Courses", exact: true }).click();
  const courseForm = page.getByRole("heading", { name: "Create course", exact: true }).locator("..");
  await courseForm.getByLabel("Title", { exact: true }).fill(title);
  await courseForm.getByLabel("Preferred course language").selectOption("en");
  await courseForm.getByRole("button", { name: "Create course", exact: true }).click();
  const lectureForm = page.getByRole("heading", { name: "Create lecture", exact: true }).locator("..");
  await lectureForm.getByLabel("Title", { exact: true }).fill(title);
  await lectureForm.getByRole("button", { name: "Create lecture", exact: true }).click();
  await expect(page.getByRole("region", { name: "Recordings", exact: true })).toBeVisible({ timeout: 30000 });
}

test("recording requires acknowledgement, handles denial, recovers and plays locally", async ({ page, context }) => {
  test.skip(process.env.PHASE4_BROWSER !== "1", "requires the local identity and database fixtures");
  test.setTimeout(90000);
  const username = process.env.PHASE4_TEST_USERNAME;
  const password = process.env.PHASE4_TEST_PASSWORD;
  if (!username || !password) throw new Error("Configure the local test account.");
  const stamp = Date.now().toString();
  await context.grantPermissions(["microphone"], { origin });
  await page.addInitScript(() => {
    const original = navigator.mediaDevices?.getUserMedia?.bind(navigator.mediaDevices);
    if (original) navigator.mediaDevices.getUserMedia = constraints => {
      if (sessionStorage.getItem("denyRecording") === "yes") {
        return Promise.reject(new DOMException("Test denial", "NotAllowedError"));
      }
      return original(constraints);
    };
    const storeAdd = IDBObjectStore.prototype.add;
    IDBObjectStore.prototype.add = function (value: unknown, key?: IDBValidKey) {
      if (this.name === "recordings" && sessionStorage.getItem("rejectRecordingStorage") === "yes") {
        throw new DOMException("Test storage quota", "QuotaExceededError");
      }
      return storeAdd.call(this, value, key);
    };
  });
  await page.goto(origin + "/courses");
  await page.getByRole("button", { name: "Continue to Keycloak" }).click();
  await page.locator("#username").fill(username);
  await page.locator("#password").fill(password);
  await page.locator("#kc-login").click();
  await expect(page.getByRole("heading", { name: "Workspaces" })).toBeVisible();
  await page.getByRole("link", { name: "Courses", exact: true }).click();
  const courseForm = page.getByRole("heading", { name: "Create course", exact: true }).locator("..");
  await courseForm.getByLabel("Title", { exact: true }).fill("Recording test " + stamp);
  await courseForm.getByLabel("Preferred course language").selectOption("en");
  await courseForm.getByRole("button", { name: "Create course", exact: true }).click();
  const lectureForm = page.getByRole("heading", { name: "Create lecture", exact: true }).locator("..");
  await lectureForm.getByLabel("Title", { exact: true }).fill("Recording lecture");
  await lectureForm.getByRole("button", { name: "Create lecture", exact: true }).click();
  const recorder = page.getByRole("region", { name: "Recordings", exact: true });
  await expect(recorder).toBeVisible({ timeout: 25000 });
  const start = recorder.getByRole("button", { name: "Start recording" });
  const consent = recorder.getByRole("checkbox");
  const output = recorder.locator("output");
  const status = recorder.locator('[role="status"]');
  await expect(start).toBeDisabled();
  await page.evaluate(() => sessionStorage.setItem("denyRecording", "yes"));
  await consent.check();
  await start.click();
  await expect(status).toContainText("microphone is unavailable or blocked");
  await page.evaluate(() => sessionStorage.removeItem("denyRecording"));
  await page.evaluate(() => sessionStorage.setItem("rejectRecordingStorage", "yes"));
  await start.click();
  await expect(status).toContainText("Could not write to browser storage");
  await page.evaluate(() => sessionStorage.removeItem("rejectRecordingStorage"));
  await start.click();
  await expect(status).toHaveText("Recording");
  await expect(output).not.toHaveText("0:00");
  await recorder.getByRole("button", { name: "Pause", exact: true }).click();
  await expect(status).toHaveText("Paused");
  await recorder.getByRole("button", { name: "Resume", exact: true }).click();
  await expect(status).toHaveText("Recording");
  await recorder.getByRole("button", { name: "Stop and review" }).click();
  const audio = recorder.locator("audio");
  await expect(audio).toBeVisible();
  await audio.evaluate(async (node: HTMLAudioElement) => {
    await node.play();
    node.pause();
    node.currentTime = 0.25;
  });
  await expect.poll(() => audio.evaluate((node: HTMLAudioElement) => node.currentTime)).toBeGreaterThan(0);
  await recorder.getByLabel("Recording title").fill("Renamed recording");
  await recorder.getByRole("button", { name: "Save recording" }).click();
  await expect(status).toContainText("Saved on this device");
  await page.reload();
  await expect(recorder.getByText("Renamed recording", { exact: true })).toBeVisible();
  await consent.check();
  await start.click();
  await expect(output).not.toHaveText("0:00");
  await page.reload();
  await recorder.getByRole("button", { name: "Recover available audio" }).click();
  await expect(status).toContainText("Recording interrupted");
  await expect(audio).toBeVisible();
  page.once("dialog", dialog => dialog.dismiss());
  await recorder.getByRole("button", { name: "Discard" }).click();
  await expect(audio).toBeVisible();
  page.once("dialog", dialog => dialog.accept());
  await recorder.getByRole("button", { name: "Discard" }).click();
  await expect(audio).toHaveCount(0);
  await expect(recorder.getByText("Renamed recording", { exact: true })).toBeVisible();
});

test("preserves failed saves and isolates one browser profile across sign-out and account changes", async ({ page, context }) => {
  test.skip(process.env.PHASE4_BROWSER !== "1", "requires both local test accounts");
  test.setTimeout(150000);
  const title = "Owner recording " + Date.now();
  await context.grantPermissions(["microphone"], { origin });
  await signIn(page, "TEST");
  await createLecture(page, "Owner lecture " + Date.now());
  const recorder = page.getByRole("region", { name: "Recordings", exact: true });
  const path = new URL(page.url()).pathname;
  const accessPath = path + "/recording-access";
  const access = await context.request.get(origin + accessPath);
  expect(access.status()).toBe(200);
  expect(access.headers()["cache-control"]).toContain("no-store");
  const owner = (await access.json()).account;
  await recorder.getByRole("checkbox").check();
  await recorder.getByRole("button", { name: "Start recording" }).click();
  await expect(recorder.locator("output")).not.toHaveText("0:00");
  await recorder.getByRole("button", { name: "Stop and review" }).click();
  await recorder.getByLabel("Recording title").fill(title);
  const audio = recorder.locator("audio");
  const digest = async () => audio.evaluate(async (node: HTMLAudioElement) => {
    const bytes = await (await fetch(node.src)).arrayBuffer();
    return Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", bytes))).join(",");
  });
  const original = await digest();
  let failedSaves = 0;
  await page.route(url => url.pathname === path, async route => {
    if (route.request().method() === "POST" && route.request().headers()["next-action"]) {
      failedSaves++;
      await route.abort();
    } else await route.continue();
  });
  await recorder.getByRole("button", { name: "Save recording" }).click();
  await expect(recorder.locator('[role="status"]')).toContainText("recording details could not be registered");
  expect(failedSaves).toBe(1);
  await page.unrouteAll({ behavior: "wait" });
  await page.reload();
  await recorder.getByRole("button", { name: "Open recording" }).click();
  expect(await digest()).toBe(original);
  await recorder.getByRole("button", { name: "Save recording" }).click();
  await expect(recorder.locator('[role="status"]')).toContainText("Saved on this device");

  const stale = await context.newPage();
  await stale.goto(origin + path);
  await stale.getByRole("button", { name: "Open recording" }).click();
  const staleAudio = stale.locator("#recordings audio");
  const oldUrl = await staleAudio.getAttribute("src");
  expect(oldUrl?.startsWith("blob:")).toBe(true);
  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page.getByRole("heading", { name: "Sign in", exact: true })).toBeVisible();
  await expect(stale.locator("#recordings")).toContainText("Recording access changed");
  await expect(staleAudio).toHaveCount(0);
  await expect(stale.getByText(title, { exact: true })).toHaveCount(0);
  expect(await stale.evaluate(async url => {
    try { return (await fetch(url)).ok; } catch { return false; }
  }, oldUrl!)).toBe(false);
  expect((await context.request.get(origin + accessPath)).status()).toBe(401);

  await signIn(page, "OTHER");
  expect((await context.request.get(origin + accessPath)).status()).toBe(404);
  await page.goto(origin + path);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  await expect(page.getByText(title, { exact: true })).toHaveCount(0);
  expect(await context.cookies(origin)).toEqual(expect.arrayContaining([
    expect.objectContaining({ name: "__Host-companion-session", httpOnly: true, secure: true }),
  ]));
  await page.goto(origin + "/workspaces");
  await createLecture(page, "Other lecture " + Date.now());
  await expect(recorder.getByText("No recordings on this device.")).toBeVisible();
  const otherAccess = await context.request.get(new URL(page.url()).origin + new URL(page.url()).pathname + "/recording-access");
  expect((await otherAccess.json()).account).not.toBe(owner);
  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page.getByRole("heading", { name: "Sign in", exact: true })).toBeVisible();
  await signIn(page, "TEST");
  await page.goto(origin + path);
  await expect(recorder.getByText(title, { exact: true })).toBeVisible();
  await recorder.getByRole("button", { name: "Open recording" }).click();
  expect(await digest()).toBe(original);
});
