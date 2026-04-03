import { test, expect } from '@playwright/test';
import { navigateToBase } from './test-config';

test.describe('Portfolio Website Test Setup', () => {
  test('seed', async ({ page }) => {
    await navigateToBase(page);
    await expect(page).toHaveTitle(/Rohith/);
  });
});
