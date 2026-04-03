# Rohith Ravi - Personal Portfolio

A modern, responsive portfolio website built with React, TypeScript, and Tailwind CSS.

## Tech Stack

- React 18 + Vite
- TypeScript
- Tailwind CSS + Shadcn UI
- Framer Motion (animations)
- React Router

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run lint` | Run ESLint |
| `npm run test` | Run tests |
| `npm run test:e2e` | Run Playwright tests (production) |
| `npm run test:e2e:local` | Run Playwright tests (local dev server) |
| `npm run test:e2e:ui` | Run Playwright tests with UI |

## Testing

### Playwright E2E Tests

The project includes comprehensive Playwright end-to-end tests for critical user journeys and functionality.

#### Test Suites

**Critical Priority Tests:**
- Page Load Performance
- Contact Link Functionality  
- Mobile Responsive Layout

**High Priority Tests:**
- Desktop Navigation
- Experience Section Accuracy
- Basic Accessibility

#### Environment Configuration

Tests can be customized using environment variables. For security, sensitive data (email, phone numbers, social profiles) is **not hardcoded** and must be provided via environment variables.

**Setup for Local Testing:**
```bash
# Copy example file 
cp .env.example .env

# Edit .env with YOUR ACTUAL values for local testing (this file is gitignored)
nano .env
```

**Your local .env should contain:**
```env
# Website Configuration  
BASE_URL=https://rohithwork.online/

# Contact Information - YOUR ACTUAL VALUES for testing
CONTACT_EMAIL=rohithravi08@gmail.com
CONTACT_PHONE=617686606
CONTACT_PHONE_COUNTRY=+31
LINKEDIN_PROFILE=rohith-ravi
GITHUB_PROFILE=rohithravi08

# Performance Thresholds (milliseconds)
MAX_LOAD_TIME=5000
MAX_FCP=3000
# ... other config values
```

**Testing Workflow:**
1. **Local Development:** Use your real values in `.env` (gitignored) to validate tests work
2. **Team Members:** Each creates their own `.env` with appropriate test values  
3. **CI/CD:** Set environment variables securely in the CI system

**Required Environment Variables:**
- `CONTACT_EMAIL` - Expected contact email address  
- `CONTACT_PHONE` - Expected phone number
- `CONTACT_PHONE_COUNTRY` - Country code (e.g., +31)
- `LINKEDIN_PROFILE` - LinkedIn profile handle
- `GITHUB_PROFILE` - GitHub username

**Optional Variables:**
- `BASE_URL` - Target website URL (default: https://rohithwork.online/)
- `MAX_LOAD_TIME` - Page load performance threshold (ms)
- `MOBILE_WIDTH`/`MOBILE_HEIGHT` - Mobile viewport dimensions

⚠️ **Security Note:** The `.env` file is gitignored to keep sensitive data out of version control.

**Missing Variables:** If required environment variables are not set, tests will show warnings but continue running with empty values (some contact link tests may fail).

#### Running Tests

```bash
# Run all tests (production config - external URL)
npx playwright test

# Run with local development server  
npx playwright test --config=playwright.local.config.ts

# Run critical tests only (on production)
npx playwright test tests/critical/

# Run with browser UI (headed mode)
npx playwright test --headed --project=chromium

# Run specific test
npx playwright test tests/critical/page-load-performance.spec.ts
```

#### Configuration Files

- **`playwright.config.ts`** - Default config (production/external testing, no baseURL)
- **`playwright.local.config.ts`** - Local development with dev server (`baseURL: http://localhost:5173`)

**How baseURL works:**
- **Local config** (`playwright.local.config.ts`): Tests use `baseURL` from config, automatically starts dev server
- **Production config** (`playwright.config.ts`): Tests use fallback URL from environment variables or default external URL

## Project Structure

```
src/
├── components/   # UI components
├── pages/        # Route pages
├── hooks/        # Custom hooks
└── lib/          # Utilities
```
