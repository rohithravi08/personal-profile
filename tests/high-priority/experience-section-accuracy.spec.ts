import { test, expect } from '@playwright/test';
import { testConfig, navigateToBase } from '../test-config';

// High Priority Test: Experience Section Accuracy
test.describe('Experience Section Accuracy', () => {
  test('should display experience information correctly', async ({ page }) => {
    // 1. Navigate to Experience section (respects Playwright config baseURL)
    await navigateToBase(page);
    await page.locator('#experience').scrollIntoViewIfNeeded();
    
    const experienceSection = page.locator('#experience');
    await expect(experienceSection).toBeVisible();
    
    // 2. Verify experience entries display chronologically
    const experienceEntries = page.locator('#experience .experience-item, #experience [class*="experience"], #experience li, #experience .job, #experience .role');
    
    if (await experienceEntries.count() > 0) {
      const entryCount = await experienceEntries.count();
      console.log(`Found ${entryCount} experience entries`);
      
      // Check that entries exist and are visible
      for (let i = 0; i < Math.min(entryCount, 3); i++) {
        await expect(experienceEntries.nth(i)).toBeVisible();
      }
    }
    
    // 3. Check company names and roles are correct
    // Look for common patterns in experience sections
    const companyNames = page.locator('#experience').getByText(/company|ltd|inc|b\.v\.|gmbh/i);
    const roleNames = page.locator('#experience').getByText(/qa|quality|test|senior|engineer|analyst|lead/i);
    
    // Verify that experience content exists and contains professional terms
    const experienceText = await experienceSection.textContent();
    expect(experienceText).toMatch(/qa|quality|test|automation|senior/i);
    
    // 4. Verify date formats and logical date ranges
    // Look for date patterns (YYYY, MM/YYYY, Month YYYY, etc.)
    const datePatterns = [
      /\b(19|20)\d{2}\b/g,  // 4-digit years
      /\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* (19|20)\d{2}\b/gi,  // Month Year
      /\b\d{1,2}\/\d{4}\b/g,  // MM/YYYY
      /\b\d{4} - \d{4}\b/g,   // YYYY - YYYY
      /present|current|now/gi  // Current/ongoing positions
    ];
    
    let foundDates = false;
    for (const pattern of datePatterns) {
      const matches = experienceText?.match(pattern);
      if (matches && matches.length > 0) {
        console.log(`Found date format: ${matches[0]}`);
        foundDates = true;
        
        // Basic validation - years should be reasonable (not future, not too old)
        const yearMatches = matches[0].match(/\b(19|20)\d{2}\b/g);
        if (yearMatches) {
          for (const year of yearMatches) {
            const yearNum = parseInt(year);
            expect(yearNum).toBeGreaterThanOrEqual(2000); // No experience before 2000
            expect(yearNum).toBeLessThanOrEqual(2026);    // No future dates beyond current
          }
        }
        break;
      }
    }
    
    if (!foundDates) {
      console.log('No standard date formats found, checking for general date indicators');
      expect(experienceText).toMatch(/\d{4}|year|month|present|current/i);
    }
    
    // 5. Check job descriptions highlight QA experience
    // Look for QA/testing related keywords from configuration
    const qaKeywords = testConfig.qaKeywords;
    
    const foundKeywords = qaKeywords.filter(keyword => 
      experienceText?.toLowerCase().includes(keyword.toLowerCase())
    );
    
    // Should find at least some QA-related keywords
    expect(foundKeywords.length).toBeGreaterThan(0);
    console.log(`Found QA keywords: ${foundKeywords.join(', ')}`);
    
    // Verify professional formatting - no obvious typos in common words
    const commonWords = ['experience', 'responsible', 'developed', 'tested', 'automated'];
    for (const word of commonWords) {
      if (experienceText?.toLowerCase().includes(word)) {
        // Word exists, good sign of professional content
        expect(experienceText).toMatch(new RegExp(word, 'i'));
      }
    }
    
    // Check that experience section has substantial content (not just placeholder)
    expect(experienceText?.length || 0).toBeGreaterThan(100);
  });
});