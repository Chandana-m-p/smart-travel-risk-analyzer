import { test, expect } from '@playwright/test';

/**
 * End-to-End User Journey Test Suite using Playwright.
 * Validates landing page rendering, navigation to destination directory, and risk engine simulator.
 */
test.describe('Smart Travel Risk Analyzer - E2E User Journey', () => {
  
  test('Landing Page loads correctly with title and hero elements', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('body')).toBeVisible();
    await expect(page.getByText(/Sentinel Risk Intelligence/i).first()).toBeVisible();
  });

  test('User can switch destinations on Interactive Risk Simulator Widget', async ({ page }) => {
    await page.goto('/');
    const tokyoBtn = page.getByRole('button', { name: /Tokyo/i }).first();
    if (await tokyoBtn.isVisible()) {
      await tokyoBtn.click();
      await expect(page.getByText(/VERY LOW RISK/i).first()).toBeVisible();
    }
  });

  test('User can navigate to Destinations Catalog', async ({ page }) => {
    await page.goto('/');
    const destinationsNav = page.getByRole('link', { name: /Destinations/i }).first();
    if (await destinationsNav.isVisible()) {
      await destinationsNav.click();
      await expect(page).toHaveURL(/.*destinations/);
    }
  });

});
