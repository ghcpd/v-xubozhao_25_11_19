import { test, expect } from '@playwright/test';

test.describe('UI Bug Tests', () => {
  
  test('UI-001: Button should not overlap with title on small viewports', async ({ page }) => {
    await page.goto('http://localhost:8080/buggy');
    
    // Set viewport to < 400px
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Get bounding boxes
    const title = page.locator('h1');
    const button = page.locator('button').first();
    
    const titleBox = await title.boundingBox();
    const buttonBox = await button.boundingBox();
    
    // Check for overlap
    if (titleBox && buttonBox) {
      const overlap = !(
        titleBox.y + titleBox.height < buttonBox.y ||
        buttonBox.y + buttonBox.height < titleBox.y ||
        titleBox.x + titleBox.width < buttonBox.x ||
        buttonBox.x + buttonBox.width < titleBox.x
      );
      
      console.log('Title box:', titleBox);
      console.log('Button box:', buttonBox);
      console.log('Overlap detected:', overlap);
      
      expect(overlap).toBe(false);
    }
  });

  test('UI-002: Text input placeholder should be readable in dark mode', async ({ page }) => {
    await page.goto('http://localhost:8080/buggy');
    
    // Enable dark mode
    await page.locator('[data-testid="theme-toggle"]').click();
    await page.waitForTimeout(500);
    
    const input = page.locator('input[type="text"]');
    const inputColor = await input.evaluate((el) => {
      const computed = window.getComputedStyle(el, '::placeholder');
      return computed.color;
    });
    
    // Parse RGB values
    const rgbMatch = inputColor.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
    if (rgbMatch) {
      const [, r, g, b] = rgbMatch.map(Number);
      
      // Calculate relative luminance
      const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      
      console.log('Placeholder color:', inputColor);
      console.log('Calculated luminance:', luminance);
      
      // In dark mode, placeholder should have sufficient luminance (> 100)
      expect(luminance).toBeGreaterThan(100);
    }
  });

  test('UI-003: Modal dialog should center vertically', async ({ page }) => {
    await page.goto('http://localhost:8080/buggy');
    
    // Open modal
    await page.locator('[data-testid="open-modal"]').click();
    
    const modal = page.locator('[data-testid="modal"]');
    await expect(modal).toBeVisible();
    
    const modalBox = await modal.boundingBox();
    const viewport = page.viewportSize();
    
    if (modalBox && viewport) {
      const modalCenterY = modalBox.y + modalBox.height / 2;
      const viewportCenterY = viewport.height / 2;
      
      console.log('Modal center Y:', modalCenterY);
      console.log('Viewport center Y:', viewportCenterY);
      
      // Allow 50px tolerance
      const verticalDifference = Math.abs(modalCenterY - viewportCenterY);
      console.log('Vertical difference:', verticalDifference);
      
      expect(verticalDifference).toBeLessThan(50);
    }
  });

  test('Fixed version: All issues should be resolved', async ({ page }) => {
    await page.goto('http://localhost:8080/fixed');
    
    // Test 1: Button overlap
    await page.setViewportSize({ width: 375, height: 667 });
    const title = page.locator('h1');
    const button = page.locator('button').first();
    
    const titleBox = await title.boundingBox();
    const buttonBox = await button.boundingBox();
    
    if (titleBox && buttonBox) {
      const overlap = !(
        titleBox.y + titleBox.height < buttonBox.y ||
        buttonBox.y + buttonBox.height < titleBox.y ||
        titleBox.x + titleBox.width < buttonBox.x ||
        buttonBox.x + buttonBox.width < titleBox.x
      );
      expect(overlap).toBe(false);
    }
    
    // Test 2: Dark mode contrast
    await page.locator('[data-testid="theme-toggle"]').click();
    await page.waitForTimeout(500);
    
    const input = page.locator('input[type="text"]');
    const inputColor = await input.evaluate((el) => {
      const computed = window.getComputedStyle(el, '::placeholder');
      return computed.color;
    });
    
    const rgbMatch = inputColor.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
    if (rgbMatch) {
      const [, r, g, b] = rgbMatch.map(Number);
      const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      expect(luminance).toBeGreaterThan(100);
    }
    
    // Test 3: Modal centering
    await page.locator('[data-testid="open-modal"]').click();
    const modal = page.locator('[data-testid="modal"]');
    await expect(modal).toBeVisible();
    
    const modalBox = await modal.boundingBox();
    const viewport = page.viewportSize();
    
    if (modalBox && viewport) {
      const modalCenterY = modalBox.y + modalBox.height / 2;
      const viewportCenterY = viewport.height / 2;
      const verticalDifference = Math.abs(modalCenterY - viewportCenterY);
      expect(verticalDifference).toBeLessThan(50);
    }
  });
});
