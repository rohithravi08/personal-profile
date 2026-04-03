// Test Environment Configuration
// This file centralizes all configurable test data that can be set via environment variables

// Ensure .env file is loaded
import * as path from 'path';
import * as fs from 'fs';
import { fileURLToPath } from 'url';

// Get current directory in ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Simple .env loader for Playwright tests
function loadEnv() {
  const envPath = path.join(__dirname, '..', '.env');
  if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf8');
    envContent.split('\n').forEach(line => {
      const match = line.match(/^([^=]+)=(.*)$/);
      if (match && !process.env[match[1]]) {
        // Remove quotes and trim whitespace
        let value = match[2].trim();
        if ((value.startsWith('"') && value.endsWith('"')) || 
            (value.startsWith("'") && value.endsWith("'"))) {
          value = value.slice(1, -1);
        }
        process.env[match[1]] = value;
      }
    });
  }
}

loadEnv();

export const testConfig = {
  // Base website URL (fallback when no baseURL in Playwright config)
  fallbackBaseUrl: process.env.BASE_URL || 'https://rohithwork.online/',
  
  // Contact Information - Required from environment variables for privacy
  contactEmail: process.env.CONTACT_EMAIL || '',
  contactPhone: process.env.CONTACT_PHONE || '',
  contactPhoneCountry: process.env.CONTACT_PHONE_COUNTRY || '',
  linkedinProfile: process.env.LINKEDIN_PROFILE || '',
  githubProfile: process.env.GITHUB_PROFILE || '',
  
  // Performance Thresholds (in milliseconds)
  maxLoadTime: parseInt(process.env.MAX_LOAD_TIME || '5000'),
  maxFcp: parseInt(process.env.MAX_FCP || '3000'),
  
  // Viewport Sizes
  mobile: {
    width: parseInt(process.env.MOBILE_WIDTH || '375'),
    height: parseInt(process.env.MOBILE_HEIGHT || '812')
  },
  desktop: {
    width: parseInt(process.env.DESKTOP_WIDTH || '1920'),
    height: parseInt(process.env.DESKTOP_HEIGHT || '1080')
  },
  
  // Test Timeouts and Delays
  animationDelay: parseInt(process.env.ANIMATION_DELAY || '500'),
  networkTimeout: parseInt(process.env.NETWORK_TIMEOUT || '30000'),
  
  // QA Keywords for experience validation
  qaKeywords: (process.env.QA_KEYWORDS || 'qa,quality assurance,testing,test automation,selenium,cypress,playwright,regression,functional testing,test cases,bug,defect,automation framework,api testing').split(',')
};

// Validation for required environment variables
const requiredEnvVars = {
  CONTACT_EMAIL: testConfig.contactEmail,
  CONTACT_PHONE: testConfig.contactPhone, 
  CONTACT_PHONE_COUNTRY: testConfig.contactPhoneCountry,
  LINKEDIN_PROFILE: testConfig.linkedinProfile,
  GITHUB_PROFILE: testConfig.githubProfile
};

const missingVars = Object.entries(requiredEnvVars)
  .filter(([key, value]) => !value)
  .map(([key]) => key);

if (missingVars.length > 0) {
  console.warn(`⚠️  Missing environment variables: ${missingVars.join(', ')}`);
  console.warn('📝 Create .env file from .env.example and set these values');
  console.warn('🔒 This ensures sensitive data stays out of version control');
  console.warn(`🔍 Debug: Looking for .env at: ${path.join(__dirname, '..', '.env')}`);
  console.warn(`🔍 Debug: .env exists: ${fs.existsSync(path.join(__dirname, '..', '.env'))}`);
}

// Helper function to navigate to base URL, respecting Playwright's baseURL config
export async function navigateToBase(page: any): Promise<void> {
  try {
    // Try relative URL first (works when baseURL is configured)
    await page.goto('/');
  } catch (error) {
    // Fallback to absolute URL (for configs without baseURL)
    await page.goto(testConfig.fallbackBaseUrl);
  }
}

// Helper function to navigate to hash fragments, respecting Playwright's baseURL config  
export async function navigateToHash(page: any, hash: string): Promise<void> {
  try {
    // Try relative URL with hash first (works when baseURL is configured)
    await page.goto(`/#${hash.replace('#', '')}`);
  } catch (error) {
    // Fallback to absolute URL with hash (for configs without baseURL)
    await page.goto(`${testConfig.fallbackBaseUrl}#${hash.replace('#', '')}`);
  }
}