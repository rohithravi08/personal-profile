import { test, expect } from '@playwright/test';
import { testConfig, navigateToBase, navigateToHash } from '../test-config';

// High Priority Test: Desktop Navigation Links  
test.describe('Desktop Navigation Links', () => {
  test('should navigate correctly to all sections on desktop', async ({ page }) => {
    // Set desktop viewport
    await page.setViewportSize({ width: testConfig.desktop.width, height: testConfig.desktop.height });
    
    // 1. Navigate to homepage (respects Playwright config baseURL)
    await navigateToBase(page);
    await page.waitForLoadState('networkidle');
    
    // Verify navigation is visible
    const navigation = page.locator('nav');
    await expect(navigation).toBeVisible();
    
    // 2. Click About navigation link and verify scroll
    const aboutLink = page.locator('nav a[href="#about"]').first();
    await expect(aboutLink).toBeVisible();
    await aboutLink.click();
    
    // Verify About section is in viewport and URL updated
    await expect(page.locator('#about')).toBeInViewport();
    expect(page.url()).toContain('#about');
    
    // 3. Click Skills navigation link and verify scroll  
    const skillsLink = page.locator('nav a[href="#skills"]').first();
    await expect(skillsLink).toBeVisible();
    await skillsLink.click();
    
    // Verify Skills section is in viewport and URL updated
    await expect(page.locator('#skills')).toBeInViewport();
    expect(page.url()).toContain('#skills');
    
    // 4. Click Experience navigation link and verify scroll
    const experienceLink = page.locator('nav a[href="#experience"]').first();  
    await expect(experienceLink).toBeVisible();
    await experienceLink.click();
    
    // Verify Experience section is in viewport and URL updated
    await expect(page.locator('#experience')).toBeInViewport();
    expect(page.url()).toContain('#experience');
    
    // 5. Verify URL fragments update correctly
    // Test direct navigation with hash (respects Playwright config baseURL)
    await navigateToHash(page, 'about');
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#about')).toBeInViewport();
    
    await navigateToHash(page, 'skills');
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#skills')).toBeInViewport();
    
    await navigateToHash(page, 'experience');
    await page.waitForLoadState('networkidle'); 
    await expect(page.locator('#experience')).toBeInViewport();
    
    // Test contact button/link if present
    const contactButton = page.locator('nav a[href="#contact"], nav button:has-text("contact")').first();
    if (await contactButton.count() > 0) {
      await contactButton.click();
      await expect(page.locator('#contact')).toBeInViewport();
    }
  });
});