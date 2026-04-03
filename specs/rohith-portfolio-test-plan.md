# Rohith Ravi Portfolio Website Test Plan

## Application Overview

A comprehensive test plan for rohithwork.online, a personal portfolio website showcasing QA expertise, experience, and skills. The site is a single-page React application with navigation sections, interactive elements, and external contact links.

## Test Scenarios

### 1. Navigation and Layout

**Seed:** `tests/seed.spec.ts`

#### 1.1. Desktop Navigation Links

**File:** `tests/navigation/desktop-navigation.spec.ts`

**Steps:**
  1. Navigate to https://rohithwork.online/
    - expect: Page loads successfully
    - expect: Main navigation is visible
  2. Click on 'About' navigation link
    - expect: Page scrolls to About section
    - expect: About section content is visible
    - expect: URL updates with #about fragment
  3. Click on 'Skills' navigation link
    - expect: Page scrolls to Skills section
    - expect: Skills content is displayed
    - expect: URL updates with #skills fragment
  4. Click on 'Experience' navigation link
    - expect: Page scrolls to Experience section
    - expect: Experience timeline is visible
    - expect: URL updates with #experience fragment
  5. Click on contact button in navigation
    - expect: Page scrolls to Contact section
    - expect: Contact information is displayed

#### 1.2. Mobile Navigation Menu

**File:** `tests/navigation/mobile-navigation.spec.ts`

**Steps:**
  1. Resize browser to mobile viewport (375px width)
    - expect: Mobile hamburger menu icon is visible
    - expect: Desktop navigation links are hidden
  2. Click on mobile menu hamburger icon
    - expect: Mobile menu opens with overlay
    - expect: Navigation links are visible in mobile menu
    - expect: Close (X) icon appears
  3. Click on 'About' link in mobile menu
    - expect: Page scrolls to About section
    - expect: Mobile menu closes automatically
    - expect: About content is visible
  4. Open mobile menu again and click outside the menu
    - expect: Mobile menu closes
    - expect: Overlay disappears
  5. Open mobile menu and click the X close button
    - expect: Mobile menu closes properly
    - expect: Hamburger icon returns

#### 1.3. Responsive Layout

**File:** `tests/navigation/responsive-layout.spec.ts`

**Steps:**
  1. Test desktop viewport (1920x1080)
    - expect: All sections display properly
    - expect: Navigation is horizontal
    - expect: Content is well-spaced
  2. Test tablet viewport (768x1024)
    - expect: Layout adapts to tablet size
    - expect: Navigation remains visible
    - expect: Sections stack appropriately
  3. Test mobile viewport (375x812)
    - expect: Mobile layout is active
    - expect: Hamburger menu is present
    - expect: Content is readable and properly sized
  4. Test very large viewport (2560x1440)
    - expect: Content doesn't become too wide
    - expect: Layout remains centered
    - expect: All elements are properly proportioned

### 2. Content Sections

**Seed:** `tests/seed.spec.ts`

#### 2.1. Hero Section

**File:** `tests/content/hero-section.spec.ts`

**Steps:**
  1. Load the homepage
    - expect: Hero section is visible above the fold
    - expect: Main headline displays Rohith's name and title
    - expect: Professional summary text is readable
  2. Check for any call-to-action buttons in hero
    - expect: Buttons are clickable and properly styled
    - expect: Hover effects work correctly
  3. Verify hero section animations
    - expect: Text animations complete properly
    - expect: No performance issues with animations
    - expect: Animations don't cause layout shifts

#### 2.2. About Section

**File:** `tests/content/about-section.spec.ts`

**Steps:**
  1. Navigate to About section
    - expect: About content loads and displays properly
    - expect: Text is readable and well-formatted
    - expect: Section has proper spacing and layout
  2. Check for profile image or visual elements
    - expect: Images load correctly
    - expect: Alt text is present for accessibility
    - expect: Images are properly sized
  3. Verify about text content
    - expect: Content accurately describes professional background
    - expect: Text is free of typos and errors
    - expect: Formatting is consistent

#### 2.3. Process Section

**File:** `tests/content/process-section.spec.ts`

**Steps:**
  1. Scroll to Process section
    - expect: Process steps are clearly displayed
    - expect: Each step has proper numbering or ordering
    - expect: Icons or visual elements load correctly
  2. Check process step descriptions
    - expect: Each step has clear, descriptive text
    - expect: Steps follow a logical sequence
    - expect: Visual hierarchy is maintained
  3. Test any interactive elements in process
    - expect: Hover effects work on process steps
    - expect: No broken animations or transitions
    - expect: Content remains accessible during interactions

#### 2.4. Skills Section

**File:** `tests/content/skills-section.spec.ts`

**Steps:**
  1. Navigate to Skills section
    - expect: Skills are organized in clear categories
    - expect: All skill items are visible
    - expect: Section layout is balanced
  2. Check skill categorization
    - expect: Skills are grouped logically (e.g., testing tools, automation, etc.)
    - expect: Category headers are clear
    - expect: No duplicate skills across categories
  3. Test skill item interactions
    - expect: Hover effects work on skill items
    - expect: Visual feedback is provided for interactive elements
    - expect: No layout breaks during interactions

#### 2.5. Experience Section

**File:** `tests/content/experience-section.spec.ts`

**Steps:**
  1. Scroll to Experience section
    - expect: Experience entries are displayed chronologically
    - expect: Each entry shows company, role, and dates
    - expect: Job descriptions are formatted properly
  2. Check experience timeline or layout
    - expect: Timeline visual (if present) renders correctly
    - expect: Dates are formatted consistently
    - expect: Most recent experience appears first
  3. Verify experience content accuracy
    - expect: Company names and roles are spelled correctly
    - expect: Date ranges make logical sense
    - expect: Descriptions highlight relevant QA experience

### 3. Contact and External Links

**Seed:** `tests/seed.spec.ts`

#### 3.1. Contact Information Display

**File:** `tests/contact/contact-display.spec.ts`

**Steps:**
  1. Navigate to Contact section
    - expect: Contact section loads with all information visible
    - expect: Email address is displayed correctly
    - expect: Phone number is formatted properly
  2. Check for social media links
    - expect: LinkedIn link is present and labeled
    - expect: GitHub link is visible
    - expect: All social icons are properly sized
  3. Verify seeking/availability tags
    - expect: Job seeking tags display (Amsterdam hybrid, Remote NL, etc.)
    - expect: Tags are styled consistently
    - expect: Information is current and accurate

#### 3.2. External Link Functionality

**File:** `tests/contact/external-links.spec.ts`

**Steps:**
  1. Click on email link (rohithravi08@gmail.com)
    - expect: Email client opens or mailto link triggers
    - expect: Email address is pre-filled correctly
    - expect: Link has proper mailto: protocol
  2. Click on phone number link
    - expect: Phone dialer opens or tel: link triggers
    - expect: Phone number format is correct (+31 617 686 606)
    - expect: Link has proper tel: protocol
  3. Click on LinkedIn link
    - expect: LinkedIn opens in new tab/window
    - expect: Link goes to correct LinkedIn profile
    - expect: Link has target='_blank' and proper security attributes
  4. Click on GitHub link
    - expect: GitHub opens in new tab/window
    - expect: Link goes to correct GitHub profile (rohithravi08)
    - expect: Link opens to expected repositories/profile
  5. Test link hover effects
    - expect: All external links show hover feedback
    - expect: Link styling changes appropriately on hover
    - expect: Cursor changes to pointer for clickable elements

#### 3.3. Contact Link Security

**File:** `tests/contact/contact-security.spec.ts`

**Steps:**
  1. Inspect external link attributes
    - expect: External links have rel='noopener noreferrer'
    - expect: Links have appropriate target attributes
    - expect: No security vulnerabilities in external links
  2. Verify email and phone link security
    - expect: Mailto links don't expose sensitive information
    - expect: Tel links are properly formatted
    - expect: No XSS vulnerabilities in contact links

### 4. Performance and Accessibility

**Seed:** `tests/seed.spec.ts`

#### 4.1. Page Load Performance

**File:** `tests/performance/page-load.spec.ts`

**Steps:**
  1. Load homepage and measure performance metrics
    - expect: Page loads within 3 seconds on normal connection
    - expect: First Contentful Paint occurs within 1.5 seconds
    - expect: Largest Contentful Paint occurs within 2.5 seconds
  2. Test with slow network connection
    - expect: Page remains functional on slow 3G
    - expect: Critical content loads first
    - expect: Loading states are appropriate
  3. Check for performance bottlenecks
    - expect: Images are optimized and properly sized
    - expect: JavaScript bundles are reasonably sized
    - expect: No unnecessary network requests

#### 4.2. Accessibility Compliance

**File:** `tests/accessibility/accessibility.spec.ts`

**Steps:**
  1. Run automated accessibility scan
    - expect: No WCAG AA violations detected
    - expect: All images have alt text
    - expect: Proper heading hierarchy is maintained
  2. Test keyboard navigation
    - expect: All interactive elements are keyboard accessible
    - expect: Tab order is logical and intuitive
    - expect: Focus indicators are clearly visible
  3. Test with screen reader simulation
    - expect: Content is properly announced to screen readers
    - expect: Navigation landmarks are present
    - expect: Form elements (if any) have proper labels
  4. Check color contrast
    - expect: Text meets WCAG AA contrast requirements
    - expect: Interactive elements have sufficient contrast
    - expect: Color is not the only way information is conveyed

#### 4.3. Cross-Browser Compatibility

**File:** `tests/compatibility/browser-support.spec.ts`

**Steps:**
  1. Test in Chrome desktop
    - expect: All features work correctly
    - expect: Layout is consistent
    - expect: Animations perform smoothly
  2. Test in Firefox desktop
    - expect: Cross-browser CSS compatibility
    - expect: JavaScript functionality works
    - expect: Performance remains acceptable
  3. Test in Safari desktop
    - expect: WebKit-specific features work
    - expect: CSS Grid/Flexbox renders correctly
    - expect: Touch interactions work properly
  4. Test on mobile Safari (iOS)
    - expect: Mobile layout functions properly
    - expect: Touch interactions are responsive
    - expect: Viewport scaling works correctly
  5. Test on mobile Chrome (Android)
    - expect: Android-specific behavior works
    - expect: Back button navigation functions
    - expect: Performance on mobile devices

### 5. Error Handling and Edge Cases

**Seed:** `tests/seed.spec.ts`

#### 5.1. Network Error Handling

**File:** `tests/errors/network-errors.spec.ts`

**Steps:**
  1. Test with intermittent network connection
    - expect: Page gracefully handles network interruptions
    - expect: Content that loaded remains accessible
    - expect: User receives appropriate feedback
  2. Test offline behavior
    - expect: Application shows appropriate offline message
    - expect: Previously loaded content remains functional
    - expect: Service worker (if present) handles offline state

#### 5.2. URL and Routing

**File:** `tests/errors/routing.spec.ts`

**Steps:**
  1. Navigate to non-existent page (e.g., /nonexistent)
    - expect: 404 page displays appropriately
    - expect: Navigation back to main site works
    - expect: Error page is styled consistently
  2. Test direct navigation to anchor links (e.g., #about)
    - expect: Page loads and scrolls to correct section
    - expect: Anchor navigation works from external sources
    - expect: Browser back/forward works with hash routing
  3. Test malformed URLs
    - expect: Application handles malformed anchors gracefully
    - expect: No JavaScript errors occur
    - expect: User can still navigate normally

#### 5.3. Content Validation

**File:** `tests/errors/content-validation.spec.ts`

**Steps:**
  1. Check for broken internal links
    - expect: All internal anchor links work correctly
    - expect: No dead links within the site
    - expect: Cross-references between sections function
  2. Validate contact information accuracy
    - expect: Email address formats correctly
    - expect: Phone number includes proper country code
    - expect: Social media links go to correct profiles
  3. Check for content consistency
    - expect: Professional information matches across sections
    - expect: No conflicting dates or information
    - expect: Spelling and grammar are correct throughout
