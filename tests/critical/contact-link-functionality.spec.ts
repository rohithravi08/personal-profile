import { test, expect } from '@playwright/test';
import { testConfig, navigateToBase } from '../test-config';

// Critical Priority Test: Contact Link Functionality  
test.describe('Contact Link Functionality', () => {
  test('should verify all contact links work correctly', async ({ page, context }) => {
    // 1. Navigate to contact section (respects Playwright config baseURL)
    await navigateToBase(page);
    await page.locator('#contact').scrollIntoViewIfNeeded();
    
    // 2. Click email link and verify mailto functionality
    const emailLink = page.locator(`a[href*="mailto:"], a[href*="${testConfig.contactEmail}"]`).first();
    await expect(emailLink).toBeVisible();
    const emailHref = await emailLink.getAttribute('href');
    
    if (testConfig.contactEmail) {
      expect(emailHref).toMatch(new RegExp(`mailto:|${testConfig.contactEmail.replace('@', '\\@')}`));
    } else {
      expect(emailHref).toMatch(/mailto:/);
      console.log('⚠️ Email validation limited - missing CONTACT_EMAIL environment variable');
    }
    
    // 3. Click phone link and verify tel functionality  
    const phoneLink = page.locator(`a[href*="tel:"], a[href*="${testConfig.contactPhone}"], a[href*="${testConfig.contactPhoneCountry}"]`).first();
    if (await phoneLink.count() > 0) {
      await expect(phoneLink).toBeVisible();
      const phoneHref = await phoneLink.getAttribute('href');
      
      // Build regex safely to handle empty values
      const phonePatterns = [
        'tel:',
        testConfig.contactPhone ? testConfig.contactPhone : '',
        testConfig.contactPhoneCountry ? testConfig.contactPhoneCountry.replace('+', '\\+') : ''
      ].filter(p => p); // Remove empty patterns
      
      expect(phoneHref).toMatch(new RegExp(phonePatterns.join('|')));
    } else {
      console.log('Phone link not found, checking for phone number text');
      if (testConfig.contactPhone && testConfig.contactPhoneCountry) {
        const phoneTextPattern = new RegExp(`\\${testConfig.contactPhoneCountry}.*${testConfig.contactPhone}|${testConfig.contactPhone}`);
        await expect(page.getByText(phoneTextPattern)).toBeVisible();
      } else {
        console.log('⚠️ Phone validation skipped - missing phone environment variables');
      }
    }
    
    // 4. Click LinkedIn link and verify it opens in new tab
    const linkedinLink = page.locator(`a[href*="linkedin.com"], a[href*="${testConfig.linkedinProfile}"]`).first();
    if (await linkedinLink.count() > 0) {
      await expect(linkedinLink).toBeVisible();
      const linkedinHref = await linkedinLink.getAttribute('href');
      
      if (testConfig.linkedinProfile) {
        expect(linkedinHref).toMatch(new RegExp(`linkedin\\.com|${testConfig.linkedinProfile}`));
      } else {
        expect(linkedinHref).toMatch(/linkedin\.com/);
      }
      
      // Check security attributes if it's an external link
      if (linkedinHref && linkedinHref.includes('http')) {
        await expect(linkedinLink).toHaveAttribute('target', '_blank');
        await expect(linkedinLink).toHaveAttribute('rel', /noopener/);
      }
    } else {
      console.log('LinkedIn link not found, checking for LinkedIn text reference');
      if (testConfig.linkedinProfile) {
        await expect(page.getByText(new RegExp(`linkedin|${testConfig.linkedinProfile}`, 'i'))).toBeVisible();
      } else {
        await expect(page.getByText(/linkedin/i)).toBeVisible();
      }
    }
    
    // 5. Click GitHub link and verify it opens in new tab  
    const githubLink = page.locator(`a[href*="github.com"], a[href*="${testConfig.githubProfile}"]`).first();
    if (await githubLink.count() > 0) {
      await expect(githubLink).toBeVisible();
      const githubHref = await githubLink.getAttribute('href');
      
      if (testConfig.githubProfile) {
        expect(githubHref).toMatch(new RegExp(`github\\.com|${testConfig.githubProfile}`));
      } else {
        expect(githubHref).toMatch(/github\.com/);
      }
      
      // Check security attributes if it's an external link
      if (githubHref && githubHref.includes('http')) {
        await expect(githubLink).toHaveAttribute('target', '_blank');
        await expect(githubLink).toHaveAttribute('rel', /noopener/);
      }
    } else {
      console.log('GitHub link not found, checking for GitHub text reference');
      if (testConfig.githubProfile) {
        await expect(page.getByText(new RegExp(`github|${testConfig.githubProfile}`, 'i'))).toBeVisible();
      } else {
        await expect(page.getByText(/github/i)).toBeVisible();
      }
    }
    
    // 6. Verify all external links have proper security attributes
    const externalLinks = page.locator('a[href^="http"]');
    const count = await externalLinks.count();
    
    for (let i = 0; i < count; i++) {
      const link = externalLinks.nth(i);
      const href = await link.getAttribute('href');
      
      if (href && (href.includes('linkedin') || href.includes('github'))) {
        await expect(link).toHaveAttribute('target', '_blank');
        await expect(link).toHaveAttribute('rel', /noopener noreferrer/);
      }
    }
  });
});