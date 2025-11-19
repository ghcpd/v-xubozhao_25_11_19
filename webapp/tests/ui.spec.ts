import { test, expect } from '@playwright/test';

// Utility to compute contrast ratio between two colors represented as `rgb(r, g, b)` or `rgba` strings.
function parseRGB(color: string): [number, number, number] {
  const match = color.match(/rgba?\(([^)]+)\)/);
  if (!match) throw new Error(`Unable to parse color: ${color}`);
  const parts = match[1].split(',').map((p) => parseFloat(p.trim()));
  return parts.slice(0, 3) as [number, number, number];
}

function relLuminance([r, g, b]: [number, number, number]): number {
  const f = (c: number) => {
    c /= 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

function contrastRatio(fg: [number, number, number], bg: [number, number, number]): number {
  const L1 = relLuminance(fg);
  const L2 = relLuminance(bg);
  const [light, dark] = L1 > L2 ? [L1, L2] : [L2, L1];
  return (light + 0.05) / (dark + 0.05);
}

// 1. Header should not overlap at narrow viewport

test('UI-001: button does not overlap the title at width < 400px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto('/');

  const title = page.locator('#app-title');
  const button = page.locator('#cta-button');

  const titleBox = await title.boundingBox();
  const buttonBox = await button.boundingBox();
  expect(titleBox).not.toBeNull();
  expect(buttonBox).not.toBeNull();
  if (!titleBox || !buttonBox) return;

  const horizontalOverlap = Math.max(0, Math.min(titleBox.x + titleBox.width, buttonBox.x + buttonBox.width) - Math.max(titleBox.x, buttonBox.x));
  const verticalOverlap = Math.max(0, Math.min(titleBox.y + titleBox.height, buttonBox.y + buttonBox.height) - Math.max(titleBox.y, buttonBox.y));

  const overlapArea = horizontalOverlap * verticalOverlap;
  expect(overlapArea).toBe(0);
});

// 2. Placeholder readable in dark mode

test('UI-002: placeholder is readable in dark mode (contrast >= 4.5)', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  const input = page.locator('#user-input');
  await expect(input).toBeVisible();

  const colors = await input.evaluate((el) => {
    const placeholderColor = getComputedStyle(el, '::placeholder').color;
    const bg = getComputedStyle(el).backgroundColor;
    return { placeholderColor, bg };
  });

  const fgRGB = parseRGB(colors.placeholderColor);
  const bgRGB = parseRGB(colors.bg);
  const ratio = contrastRatio(fgRGB, bgRGB);

  expect(ratio).toBeGreaterThanOrEqual(4.5);
});

// 3. Modal centers vertically & horizontally

test('UI-003: modal dialog is centered', async ({ page }) => {
  await page.goto('/');
  await page.locator('#cta-button').click();
  const dialog = page.locator('.modal-dialog');
  await expect(dialog).toBeVisible();

  const box = await dialog.boundingBox();
  const viewport = page.viewportSize();
  expect(box).not.toBeNull();
  expect(viewport).not.toBeNull();
  if (!box || !viewport) return;

  const centerX = box.x + box.width / 2;
  const centerY = box.y + box.height / 2;
  const expectedX = viewport.width / 2;
  const expectedY = viewport.height / 2;

  // Allow a small tolerance for subpixel rendering
  const tolerance = 5;
  expect(Math.abs(centerX - expectedX)).toBeLessThanOrEqual(tolerance);
  expect(Math.abs(centerY - expectedY)).toBeLessThanOrEqual(tolerance);
});

// 4. Capture a screenshot for documentation

test('@screenshot captures the fixed UI', async ({ page }) => {
  await page.goto('/');
  await page.locator('#cta-button').click();
  await page.waitForSelector('.modal.open');
  await page.screenshot({ path: 'screenshots/ui-fixed.png', fullPage: true });
});
