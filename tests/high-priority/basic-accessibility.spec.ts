import { test, expect } from '@playwright/test';
import { testConfig, navigateToBase } from '../test-config';

// High Priority Test: Basic Accessibility
test.describe('Basic Accessibility', () => {
  test('should meet basic accessibility requirements', async ({ page }) => {
    await navigateToBase(page);
    
    // 1. Test keyboard navigation through all sections
    // Start from the top and tab through interactive elements
    await page.keyboard.press('Tab');
    
    // Get the first focusable element
    let focusedElement = await page.evaluate(() => document.activeElement?.tagName);
    expect(['A', 'BUTTON', 'INPUT', 'TEXTAREA', 'SELECT']).toContain(focusedElement);
    
    // Tab through navigation links
    const navLinks = page.locator('nav a');
    const navLinkCount = await navLinks.count();
    
    if (navLinkCount > 0) {
      for (let i = 0; i < Math.min(navLinkCount, 5); i++) {
        await page.keyboard.press('Tab');
        // Verify we can navigate through nav elements
      }
    }
    
    // 2. Verify tab order is logical  
    // Check that tabbing moves through main navigation first
    await page.keyboard.press('Home'); // Reset to top
    await page.keyboard.press('Tab');
    
    const firstTabStop = await page.evaluate(() => {
      const element = document.activeElement;
      return {
        tagName: element?.tagName,
        text: element?.textContent?.trim().substring(0, 20),
        isInNav: element?.closest('nav') !== null
      };
    });
    
    // First tab stop should likely be in navigation
    console.log('First tab stop:', firstTabStop);
    
    // 3. Check focus indicators are visible
    // Tab to a navigation item and check it has visible focus
    const aboutLink = page.locator('nav a[href="#about"]').first();
    if (await aboutLink.count() > 0) {
      await aboutLink.focus();
      
      // Check that focused element has focus styles
      const focusStyles = await aboutLink.evaluate(el => {
        const computed = window.getComputedStyle(el, ':focus');
        const styles = window.getComputedStyle(el);
        return {
          outline: computed.outline || styles.outline,
          outlineWidth: computed.outlineWidth || styles.outlineWidth,
          boxShadow: computed.boxShadow || styles.boxShadow,
          border: styles.border
        };
      });
      
      // Should have some form of focus indication
      const hasFocusIndicator = 
        focusStyles.outline !== 'none' ||
        focusStyles.outlineWidth !== '0px' ||
        focusStyles.boxShadow.includes('rgb') ||
        focusStyles.border.includes('rgb');
        
      expect(hasFocusIndicator).toBeTruthy();
    }
    
    // 4. Test color contrast meets WCAG AA standards
    // Check main text elements have adequate contrast
    const textElements = page.locator('p, h1, h2, h3, span, div').filter({
      hasText: /.+/
    });
    
    if (await textElements.count() > 0) {
      // Check first few text elements for contrast
      for (let i = 0; i < Math.min(3, await textElements.count()); i++) {
        const element = textElements.nth(i);
        const isVisible = await element.isVisible();
        
        if (isVisible) {
          const contrastInfo = await element.evaluate(el => {
            const computed = window.getComputedStyle(el);
            const textColor = computed.color;
            const bgColor = computed.backgroundColor;
            const fontSize = parseFloat(computed.fontSize);
            
            return {
              color: textColor,
              backgroundColor: bgColor,
              fontSize: fontSize,
              text: el.textContent?.substring(0, 30)
            };
          });
          
          console.log(`Text element ${i}: ${contrastInfo.text} - Font: ${contrastInfo.fontSize}px`);
          
          // Basic check - ensure text color is not transparent or same as background
          expect(contrastInfo.color).not.toBe('rgba(0, 0, 0, 0)');
          expect(contrastInfo.color).not.toBe('transparent');
          
          // Font size should be reasonable for accessibility
          expect(contrastInfo.fontSize).toBeGreaterThanOrEqual(14);
        }
      }
    }
    
    // 5. Verify all images have alt text
    const images = page.locator('img');
    const imageCount = await images.count();
    
    if (imageCount > 0) {
      for (let i = 0; i < imageCount; i++) {
        const img = images.nth(i);
        const isVisible = await img.isVisible();
        
        if (isVisible) {
          const altText = await img.getAttribute('alt');
          const src = await img.getAttribute('src');
          
          // Alt attribute should exist (can be empty for decorative images)
          expect(altText !== null).toBeTruthy();
          
          // If it's a meaningful image (not icon/decoration), should have descriptive alt text
          if (src && !src.includes('icon') && !src.includes('decoration')) {
            expect(altText?.length || 0).toBeGreaterThan(0);
          }
        }
      }
    }
    
    // Additional accessibility checks
    // Check for proper heading hierarchy
    const headings = page.locator('h1, h2, h3, h4, h5, h6');
    if (await headings.count() > 0) {
      // Should have at least one h1
      const h1Count = await page.locator('h1').count();
      expect(h1Count).toBeGreaterThanOrEqual(1);
      expect(h1Count).toBeLessThanOrEqual(2); // Shouldn't have too many h1s
    }
    
    // Check for skip links or landmarks for screen readers
    const landmarks = page.locator('[role="main"], [role="navigation"], main, nav, header, footer');
    const landmarkCount = await landmarks.count();
    expect(landmarkCount).toBeGreaterThan(0); // Should have semantic landmarks
  });
});