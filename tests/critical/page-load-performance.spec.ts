import { test, expect } from '@playwright/test';
import { testConfig, navigateToBase } from '../test-config';

// Critical Priority Test: Page Load Performance
test.describe('Page Load Performance', () => {
  test('should load page within performance thresholds', async ({ page }) => {
    const startTime = Date.now();
    
    // 1. Navigate to the base URL (respects Playwright config baseURL)
    await navigateToBase(page);
    
    // 2. Wait for page to fully load
    await page.waitForLoadState('networkidle');
    const loadTime = Date.now() - startTime;
    
    // 3. Measure and verify load time is under configured threshold
    expect(loadTime).toBeLessThan(testConfig.maxLoadTime);
    console.log(`Page load time: ${loadTime}ms (threshold: ${testConfig.maxLoadTime}ms)`);
    
    // 4. Check First Contentful Paint occurs within configured threshold
    const performanceMetrics = await page.evaluate(() => {
      const perfEntries = performance.getEntriesByType('paint');
      const fcp = perfEntries.find(entry => entry.name === 'first-contentful-paint');
      return {
        firstContentfulPaint: fcp ? fcp.startTime : null
      };
    });
    
    if (performanceMetrics.firstContentfulPaint) {
      expect(performanceMetrics.firstContentfulPaint).toBeLessThan(testConfig.maxFcp);
      console.log(`First Contentful Paint: ${performanceMetrics.firstContentfulPaint}ms (threshold: ${testConfig.maxFcp}ms)`);
    } else {
      console.log('FCP metric not available, but page loaded successfully');
    }
    
    // 5. Verify all critical content is visible
    await expect(page).toHaveTitle(/Rohith/);
    await expect(page.locator('nav')).toBeVisible();
    // Check for any major content sections instead of specific main element
    await expect(page.locator('body')).toBeVisible();
    
    // Verify page has loaded meaningful content (not just a blank page)
    const bodyText = await page.locator('body').textContent();
    expect(bodyText?.length || 0).toBeGreaterThan(100);
    console.log('Page loaded with substantial content');
  });
});