import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('/');

  // Expect the page to have a title
  await expect(page).toHaveTitle(/./);
});

test('homepage loads successfully', async ({ page }) => {
  await page.goto('/');

  // Check that the page loaded without errors
  await expect(page.locator('body')).toBeVisible();
});
