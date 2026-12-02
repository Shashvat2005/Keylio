import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

const secret = "Keylio browser test secret";
const website = "example.com";

async function enterInputs(page: Page) {
  await page.getByLabel("Master secret", { exact: true }).fill(secret);
  await page.getByLabel("Website", { exact: true }).fill(website);
}

async function expectLoadedLock(page: Page) {
  const lock = page.locator(".hero-art");
  await expect(lock).toBeVisible();
  await expect.poll(() => lock.locator("img").evaluate((image) => image.naturalWidth)).toBeGreaterThan(0);
  await expect(lock).toBeInViewport();
}

test("shows a loaded lock and plays one reflection on desktop", async ({ page }) => {
  await page.addInitScript(() => {
    document.addEventListener("animationend", (event) => {
      if (event.animationName === "lock-reflection") performance.mark("lock-reflection-ended");
    });
  });
  await page.goto("/");
  await expectLoadedLock(page);
  const reflection = page.getByTestId("hero-reflection");
  await expect(reflection).toHaveCSS("animation-name", "lock-reflection");
  await expect(reflection).toHaveCSS("animation-iteration-count", "1");
  await expect.poll(() => page.evaluate(() => performance.getEntriesByName("lock-reflection-ended").length)).toBe(1);
});

for (const width of [320, 375]) {
  test.describe(`phone at ${width}px`, () => {
    test.use({ isMobile: true, hasTouch: true, viewport: { width, height: 812 } });

    test("shows the lock in the first viewport without horizontal overflow", async ({ page }) => {
      await page.goto("/");
      await expectLoadedLock(page);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    });
  });
}

test("closes the result lock after valid generation and resets when inputs change", async ({ page }) => {
  await page.goto("/");
  const lock = page.getByTestId("result-lock");
  const shackle = lock.locator(".result-lock-shackle");
  const generate = page.getByRole("button", { name: "Generate password", exact: true });
  const copy = page.getByRole("button", { name: "Copy password" });

  await expect(lock).toHaveAttribute("data-state", "idle");
  await expect(copy).toBeDisabled();
  await generate.click();
  await expect(page.getByRole("alert").filter({ hasText: "Enter your master secret." })).toBeVisible();
  await expect(lock).toHaveAttribute("data-state", "idle");

  await enterInputs(page);
  await shackle.evaluate((part) => {
    part.addEventListener("transitionend", (event) => {
      if (event.propertyName === "transform") performance.mark("lock-shackle-settled");
    }, { once: true });
  });
  const openTransform = await shackle.evaluate((part) => getComputedStyle(part).transform);
  expect(openTransform).not.toBe("none");
  await generate.click();
  await expect(lock).toHaveAttribute("data-state", "ready");
  await expect(copy).toBeEnabled();
  await expect(page.getByRole("status")).toHaveText("Password generated.");
  await expect(shackle).toHaveCSS("transform", "none");
  await expect.poll(() => page.evaluate(() => performance.getEntriesByName("lock-shackle-settled").length)).toBe(1);

  await page.getByLabel("Website", { exact: true }).fill("example.org");
  await expect(lock).toHaveAttribute("data-state", "idle");
  await expect(copy).toBeDisabled();
  await expect(shackle).toHaveCSS("transform", openTransform);
});

test("respects reduced motion and still confirms password generation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expectLoadedLock(page);
  await expect(page.getByTestId("hero-reflection")).toHaveCSS("animation-name", "none");

  await enterInputs(page);
  await page.getByRole("button", { name: "Generate password", exact: true }).click();
  const lock = page.getByTestId("result-lock");
  await expect(lock).toHaveAttribute("data-state", "ready");
  await expect(lock.locator(".result-lock-shackle")).toHaveCSS("transition-duration", "0s");
  await expect(page.getByRole("status")).toHaveText("Password generated.");
});

test("recreates, reveals, and copies a password and rotates it by version", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await enterInputs(page);
  const generate = page.getByRole("button", { name: "Generate password", exact: true });
  const password = page.getByLabel("Generated password", { exact: true });

  await generate.click();
  await expect(password).toHaveAttribute("type", "password");
  const first = await password.inputValue();
  expect(first).toHaveLength(16);

  await page.getByRole("button", { name: "Show generated password" }).click();
  await expect(password).toHaveAttribute("type", "text");
  await page.getByRole("button", { name: "Copy password" }).click();
  await expect(page.getByRole("button", { name: "Copied", exact: true })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(first);

  await generate.click();
  await expect(password).toHaveValue(first);
  await page.getByText("Advanced settings", { exact: true }).click();
  await page.getByLabel("Version", { exact: true }).fill("2");
  await generate.click();
  await expect(password).toHaveValue(/.{16}/);
  await expect(password).not.toHaveValue(first);
});

test("explains local generation at the master-secret field", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByLabel("Master secret", { exact: true })).toHaveAccessibleDescription(
    "Your master secret stays in this browser. Learn about security"
  );
  await page.getByRole("link", { name: "Learn about security" }).click();
  await expect(page.getByRole("heading", { name: "Generated on your device." })).toBeVisible();
  const flow = page.getByRole("list", { name: "How a password is generated" });
  await expect(flow.getByRole("listitem")).toHaveCount(3);
});
