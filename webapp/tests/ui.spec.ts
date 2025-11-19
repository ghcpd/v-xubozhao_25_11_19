import { expect, test } from "@playwright/test";
import fs from "fs";
import path from "path";

const screenshotDir = path.join(process.cwd(), "screenshots");

function ensureScreenshotDir() {
  if (!fs.existsSync(screenshotDir)) {
    fs.mkdirSync(screenshotDir, { recursive: true });
  }
}

test.beforeAll(() => {
  ensureScreenshotDir();
});

test("header action respects small viewports", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/index.html", { waitUntil: "networkidle" });
  await expect(page.locator(".app__title")).toBeVisible();
  const titleBox = await page.locator(".app__title").boundingBox();
  const ctaBox = await page.locator("#headerCta").boundingBox();

  expect(titleBox).toBeTruthy();
  expect(ctaBox).toBeTruthy();

  if (!titleBox || !ctaBox) {
    throw new Error("Elements missing for layout assertion");
  }

  const titleBottom = titleBox.y + titleBox.height;
  expect(ctaBox.y).toBeGreaterThanOrEqual(titleBottom - 1);
});

test("placeholder maintains readable contrast in dark mode", async ({ page }) => {
  await page.goto("/index.html", { waitUntil: "networkidle" });
  await expect(page.locator(".app__title")).toBeVisible();
  await page.locator(".dark-toggle__slider").click();

  const { placeholderColor, inputBackground } = await page.evaluate(() => {
    const input = document.querySelector<HTMLInputElement>("input[type='email']");
    if (!input) {
      return { placeholderColor: "", inputBackground: "" };
    }
    const placeholder = getComputedStyle(input, "::placeholder").color;
    const background = getComputedStyle(input).backgroundColor;
    return { placeholderColor: placeholder, inputBackground: background };
  });

  expect(placeholderColor).toBe("rgb(184, 193, 220)");
  expect(placeholderColor).not.toBe(inputBackground);
});

test("modal stays vertically centered", async ({ page }) => {
  await page.goto("/index.html", { waitUntil: "networkidle" });
  await expect(page.locator(".app__title")).toBeVisible();
  await page.locator("#openModal").click();

  const modalBox = await page.locator("#feedbackModal .modal__content").boundingBox();
  expect(modalBox).toBeTruthy();
  if (!modalBox) {
    throw new Error("Modal bounding box unavailable");
  }

  const viewport = page.viewportSize();
  if (!viewport) {
    throw new Error("Viewport unavailable");
  }

  const modalCenterX = modalBox.x + modalBox.width / 2;
  const modalCenterY = modalBox.y + modalBox.height / 2;
  const viewportCenterX = viewport.width / 2;
  const viewportCenterY = viewport.height / 2;

  expect(Math.abs(modalCenterX - viewportCenterX)).toBeLessThanOrEqual(6);
  expect(Math.abs(modalCenterY - viewportCenterY)).toBeLessThanOrEqual(6);

  await page.screenshot({ path: path.join(screenshotDir, "fixed-ui.png"), fullPage: true });
});
