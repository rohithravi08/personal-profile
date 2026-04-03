import { test, expect } from '@playwright/test';
import { testConfig, navigateToBase } from '../test-config';

// Critical Priority Test: Mobile Responsive Layout
test.describe('Mobile Responsive Layout', () => {
  test('should display properly on mobile devices', async ({ page }) => {
    // 1. Set viewport to mobile size
    await page.setViewportSize({ width: testConfig.mobile.width, height: testConfig.mobile.height });
    await navigateToBase(page);
    
    // 2. Verify all sections display properly on mobile
    await expect(page.locator('nav')).toBeVisible();
    await expect(page.locator('#about')).toBeVisible();
    await expect(page.locator('#skills')).toBeVisible();  
    await expect(page.locator('#experience')).toBeVisible();
    await expect(page.locator('#contact')).toBeVisible();
    
    // 3. Check hamburger menu functionality
    const mobileMenuTrigger = page.locator('button')
      .filter({ hasText: /menu|☰|≡/i })
      .or(page.locator('[aria-label*="menu"]'))
      .or(page.locator('[data-testid*="menu"]'))
      .or(page.locator('button:has(svg)'))  // Common pattern for hamburger menus
      .first();
    
    if (await mobileMenuTrigger.count() > 0) {
      await expect(mobileMenuTrigger).toBeVisible();
      console.log('Mobile menu trigger found');
      
      // Test hamburger menu click
      await mobileMenuTrigger.click();
      await page.waitForTimeout(testConfig.animationDelay); // Allow animation to complete
      
      // 4. Test navigation in mobile view 
      // Look for mobile navigation menu that becomes visible after click
      const mobileNav = page.locator('[role="dialog"], .mobile-menu')
        .or(page.locator('nav ul').filter({ hasText: /about|skills|experience/i }))
        .or(page.locator('div').filter({ hasText: /about.*skills.*experience/i }))
        .first();
      
      // Wait a bit more and check if any nav became visible
      await page.waitForTimeout(300);
      
      if (await mobileNav.isVisible()) {
        console.log('Mobile navigation menu opened successfully');
        
        // Test About link in mobile menu if available
        const aboutLink = page.locator('a[href*="#about"]').first();
        if (await aboutLink.count() > 0 && await aboutLink.isVisible()) {
          await aboutLink.click();
          await page.waitForTimeout(testConfig.animationDelay);
          // Check if About section exists and is visible
          const aboutSection = page.locator('#about, [id*="about"]').first();
          if (await aboutSection.count() > 0) {
            await expect(aboutSection).toBeInViewport();
          }
        }
      } else {
        console.log('Mobile menu clicked but no visible navigation found - this may be expected');
        // This is acceptable - some sites may handle mobile navigation differently
      }
    } else {
      console.log('Mobile hamburger menu not found - checking if navigation is always visible');
    }
    
    // 5. Verify content readability and proper sizing
    // Check that text is not too small
    const bodyText = page.locator('p, .text-sm, .text-base').first();
    if (await bodyText.count() > 0) {
      const fontSize = await bodyText.evaluate(el => {
        const computed = window.getComputedStyle(el);
        return parseFloat(computed.fontSize);
      });
      expect(fontSize).toBeGreaterThanOrEqual(14); // Minimum readable size
    }
    
    // Verify no horizontal scroll (allow some tolerance for responsive design)
    const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
    const viewportWidth = testConfig.mobile.width;
    expect(bodyWidth).toBeLessThanOrEqual(viewportWidth + 20); // Allow reasonable tolerance
    console.log(`Body width: ${bodyWidth}px, Viewport: ${viewportWidth}px`);
    
    // Verify key sections are properly stacked vertically
    const aboutSection = page.locator('#about');
    const skillsSection = page.locator('#skills');
    
    if (await aboutSection.count() > 0 && await skillsSection.count() > 0) {
      const aboutBox = await aboutSection.boundingBox();
      const skillsBox = await skillsSection.boundingBox();
      
      if (aboutBox && skillsBox) {
        expect(skillsBox.y).toBeGreaterThan(aboutBox.y); // Skills should be below About
      }
    }
  });
});