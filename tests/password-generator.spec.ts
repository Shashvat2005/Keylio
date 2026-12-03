import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

const secret = "Keylio browser test secret";
const website = "example.com";

async function enterInputs(page: Page) {
  await page.getByLabel("Master secret", { exact: true }).fill(secret);
  await page.getByLabel("Website", { exact: true }).fill(website);
}

for (const width of [320, 375]) {
  test.describe(`phone at ${width}px`, () => {
    test.use({ isMobile: true, hasTouch: true, viewport: { width, height: 812 } });

    test("keeps all routes within the viewport", async ({ page }) => {
      for (const path of ["/", "/how-it-works", "/security"]) {
        await page.goto(path);
        await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
        await page.evaluate(() => document.fonts.ready.then(() => undefined));
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
        if (path === "/") {
          await page.getByText("Password format", { exact: true }).click();
        }
        const characterOptionsFit = await page.locator(".character-option").evaluateAll(
          (options) => options.every((option) => option.scrollWidth <= option.clientWidth)
        );
        expect(characterOptionsFit).toBe(true);
      }
    });
  });
}

test("updates the character display and clears the result when inputs change", async ({ page }) => {
  await page.goto("/");
  const result = page.getByRole("region", { name: "Your password" });
  const slots = result.locator(".character-matrix [data-filled]");
  const generate = page.getByRole("button", { name: "Generate password", exact: true });
  const copy = result.getByRole("button", { name: "Copy password" });

  await expect(result).toHaveAttribute("data-state", "idle");
  await expect(slots).toHaveCount(16);
  await expect(copy).toBeDisabled();
  await generate.click();
  await expect(page.getByRole("alert").filter({ hasText: "Enter your master secret." })).toBeVisible();
  await expect(page.getByLabel("Master secret", { exact: true })).toBeFocused();

  await enterInputs(page);
  await page.getByText("Password format", { exact: true }).click();
  await page.getByRole("spinbutton", { name: "Password length in characters" }).fill("20");
  await expect(slots).toHaveCount(20);
  await generate.click();
  await expect(result).toHaveAttribute("data-state", "ready");
  await expect(copy).toBeEnabled();
  await expect(page.getByRole("status")).toHaveText("Password generated.");
  await expect(page.getByLabel("Generated password", { exact: true })).toHaveValue(/^.{20}$/);

  await page.getByLabel("Website", { exact: true }).fill("example.org");
  await expect(result).toHaveAttribute("data-state", "idle");
  await expect(copy).toBeDisabled();
});

test("respects reduced motion and still confirms password generation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await enterInputs(page);
  await page.getByRole("button", { name: "Generate password", exact: true }).click();
  const result = page.getByRole("region", { name: "Your password" });
  await expect(result).toHaveAttribute("data-state", "ready");
  await expect(result.locator(".character-matrix [data-filled]").first()).toHaveCSS("animation-name", "none");
  await expect(page.getByRole("status")).toHaveText("Password generated.");
});

test("sweeps the readout from left to right on every generation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => {
    document.addEventListener("animationstart", (event) => {
      if (event.animationName === "readout-sweep" &&
          event.target instanceof Element && event.target.matches(".character-matrix > :first-child")) {
        performance.mark("keylio-readout-start");
      }
    });
  });
  await page.goto("/");
  await enterInputs(page);
  const generate = page.getByRole("button", { name: "Generate password", exact: true });
  const cells = page.locator(".character-matrix [data-filled]");

  for (const generation of [1, 2]) {
    await generate.click();
    await expect.poll(() => page.evaluate(
      () => performance.getEntriesByName("keylio-readout-start").length
    )).toBe(generation);
    await expect(cells.first()).toHaveCSS("animation-delay", "0s");
    await expect(cells.last()).toHaveCSS("animation-delay", "0.18s");
    await expect(page.getByRole("button", { name: "Copy password" })).toBeEnabled();
  }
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
    "Your secret stays in this browser. Learn about security"
  );
  await page.getByRole("link", { name: "Learn about security" }).click();
  await expect(page.getByRole("heading", { name: "Generated on your device." })).toBeVisible();
  const flow = page.getByRole("list", { name: "How a password is generated" });
  await expect(flow.getByRole("listitem")).toHaveCount(3);
});

test("links to guide sections and back to the generator", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /Rotate by version/ }).click();
  await expect(page).toHaveURL(/how-it-works#rotation$/);
  await expect(page.getByRole("heading", { name: "Rotate a password" })).toBeInViewport();
  await page.getByRole("navigation", { name: "On this page" }).getByRole("link", { name: "Create a password" }).click();
  await expect(page).toHaveURL(/#getting-started$/);
  await page.getByRole("link", { name: "Open the generator" }).click();
  await expect(page).toHaveURL(/\/#generator$/);
  await expect(page.getByRole("heading", { name: "Create a password" })).toBeInViewport();
});
