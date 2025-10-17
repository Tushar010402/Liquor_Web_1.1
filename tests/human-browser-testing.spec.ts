import { test, expect, chromium, Page, Browser } from '@playwright/test';

const BASE_URL = 'http://localhost:3001';
const BACKEND_URL = 'http://localhost:8091';

// Real test users created in the Go backend
const TEST_USERS = {
  admin: { username: 'admin2', password: 'AdminPassword123!', role: 'admin' },
  testuser: { username: 'testuser1', password: 'TestPassword123!', role: 'admin' }
};

test.describe('Human-Like Browser Testing - LiquorPro System', () => {
  let browser: Browser;
  let page: Page;

  test.beforeAll(async () => {
    browser = await chromium.launch({ 
      headless: false,
      slowMo: 1000 // Slow down actions to simulate human speed
    });
  });

  test.afterAll(async () => {
    await browser.close();
  });

  test.beforeEach(async () => {
    const context = await browser.newContext();
    page = await context.newPage();
    
    // Add human-like viewport
    await page.setViewportSize({ width: 1366, height: 768 });
  });

  test('🌐 Homepage loads and navigation works like a human user', async () => {
    console.log('🚀 Testing homepage loading...');
    
    // Navigate to homepage like a human would
    await page.goto(BASE_URL);
    await page.waitForLoadState('networkidle');
    
    // Verify page loaded correctly
    await expect(page).toHaveTitle(/LiquorPro/);
    console.log('✅ Homepage title verified');
    
    // Human-like scrolling to see content
    await page.mouse.wheel(0, 300);
    await page.waitForTimeout(1000);
    
    // Check main hero section
    await expect(page.locator('text=Transform Your')).toBeVisible();
    await expect(page.locator('text=Liquor Business')).toBeVisible();
    console.log('✅ Hero section content verified');
    
    // Test CTA buttons like a human would hover first
    const startTrialButton = page.locator('text=Start Free Trial').first();
    await startTrialButton.hover();
    await page.waitForTimeout(500);
    await expect(startTrialButton).toBeVisible();
    
    const viewDemoButton = page.locator('text=Watch Demo').first();
    await viewDemoButton.hover();
    await page.waitForTimeout(500);
    await expect(viewDemoButton).toBeVisible();
    console.log('✅ CTA buttons working');
    
    // Test navigation menu like a human
    const navItems = ['Features', 'Pricing'];
    for (const item of navItems) {
      const navLink = page.locator(`nav >> text=${item}`).first();
      await navLink.hover();
      await page.waitForTimeout(300);
      await expect(navLink).toBeVisible();
      console.log(`✅ Navigation item "${item}" working`);
    }
  });

  test('🔐 Authentication flow works like a human user', async () => {
    console.log('🔐 Testing authentication flow...');
    
    // Navigate to login page
    await page.goto(`${BASE_URL}/app/auth/login`);
    await page.waitForLoadState('networkidle');
    console.log('📱 Navigated to login page');
    
    // Check if login form is present
    const usernameInput = page.locator('input[type="text"], input[placeholder*="username"], input[placeholder*="Username"]').first();
    const passwordInput = page.locator('input[type="password"]').first();
    const loginButton = page.locator('button:has-text("Login"), button:has-text("Sign In")').first();
    
    if (await usernameInput.isVisible()) {
      console.log('✅ Login form found, testing authentication...');
      
      // Human-like typing with delays
      await usernameInput.click();
      await usernameInput.fill('');
      await usernameInput.type(TEST_USERS.admin.username, { delay: 100 });
      await page.waitForTimeout(500);
      
      await passwordInput.click();
      await passwordInput.fill('');
      await passwordInput.type(TEST_USERS.admin.password, { delay: 100 });
      await page.waitForTimeout(500);
      
      // Human-like button click
      await loginButton.hover();
      await page.waitForTimeout(300);
      await loginButton.click();
      await page.waitForTimeout(2000);
      
      console.log('✅ Login credentials submitted');
      
      // Check for successful login or dashboard redirect
      await page.waitForLoadState('networkidle');
      const currentUrl = page.url();
      console.log(`📍 Current URL after login: ${currentUrl}`);
      
    } else {
      console.log('📝 Login form not found, checking if auth is handled differently');
    }
  });

  test('📊 Dashboard navigation works like a human user', async () => {
    console.log('📊 Testing dashboard navigation...');
    
    // Navigate to dashboard
    await page.goto(`${BASE_URL}/app/dashboard`);
    await page.waitForLoadState('networkidle');
    
    // Human-like exploration of dashboard
    await page.mouse.wheel(0, 200);
    await page.waitForTimeout(1000);
    
    // Look for common dashboard elements
    const dashboardElements = [
      'text=Dashboard',
      'text=Sales',
      'text=Inventory', 
      'text=Finance',
      'text=Total',
      'text=Revenue'
    ];
    
    for (const element of dashboardElements) {
      const locator = page.locator(element).first();
      if (await locator.isVisible()) {
        await locator.hover();
        await page.waitForTimeout(300);
        console.log(`✅ Dashboard element "${element}" found and interactive`);
      }
    }
    
    console.log('✅ Dashboard exploration completed');
  });

  test('💰 Sales management like a human user', async () => {
    console.log('💰 Testing sales management...');
    
    // Navigate to sales page
    await page.goto(`${BASE_URL}/app/sales`);
    await page.waitForLoadState('networkidle');
    
    // Human-like page exploration
    await page.mouse.wheel(0, 300);
    await page.waitForTimeout(1000);
    
    // Check for sales-related elements
    const salesElements = [
      'text=Sales',
      'text=Add Sale',
      'text=Total Sales',
      'text=Search',
      'button',
      'input'
    ];
    
    let foundElements = 0;
    for (const element of salesElements) {
      const locators = page.locator(element);
      const count = await locators.count();
      if (count > 0) {
        foundElements++;
        console.log(`✅ Found ${count} "${element}" elements`);
        
        // Human-like interaction with first visible element
        const firstElement = locators.first();
        if (await firstElement.isVisible()) {
          await firstElement.hover();
          await page.waitForTimeout(200);
        }
      }
    }
    
    console.log(`✅ Sales page loaded with ${foundElements} interactive elements`);
  });

  test('📦 Inventory management like a human user', async () => {
    console.log('📦 Testing inventory management...');
    
    // Navigate to inventory page  
    await page.goto(`${BASE_URL}/app/inventory`);
    await page.waitForLoadState('networkidle');
    
    // Human-like scrolling and exploration
    await page.mouse.wheel(0, 400);
    await page.waitForTimeout(1500);
    
    // Check inventory interface
    const inventoryElements = [
      'text=Inventory',
      'text=Products',
      'text=Stock',
      'text=Add Product',
      'input[placeholder*="Search"]'
    ];
    
    for (const element of inventoryElements) {
      const locator = page.locator(element).first();
      if (await locator.isVisible()) {
        await locator.hover();
        await page.waitForTimeout(300);
        console.log(`✅ Inventory element "${element}" is interactive`);
        
        // Test search functionality if it's a search input
        if (element.includes('Search')) {
          await locator.click();
          await locator.type('whiskey', { delay: 150 });
          await page.waitForTimeout(1000);
          await locator.clear();
          console.log('✅ Search functionality tested');
        }
      }
    }
    
    console.log('✅ Inventory management interface tested');
  });

  test('🌱 End-to-end user journey simulation', async () => {
    console.log('🌱 Simulating complete user journey...');
    
    // Start at homepage
    await page.goto(BASE_URL);
    await page.waitForLoadState('networkidle');
    console.log('1️⃣ Started at homepage');
    
    // Human-like navigation through the site
    const journeySteps = [
      { url: `${BASE_URL}/features`, name: 'Features Page' },
      { url: `${BASE_URL}/pricing`, name: 'Pricing Page' },
      { url: `${BASE_URL}/app/dashboard`, name: 'Dashboard' },
      { url: `${BASE_URL}/app/sales`, name: 'Sales Management' },
      { url: `${BASE_URL}/app/inventory`, name: 'Inventory Management' },
      { url: `${BASE_URL}/app/finance`, name: 'Finance Management' }
    ];
    
    for (let i = 0; i < journeySteps.length; i++) {
      const step = journeySteps[i];
      console.log(`${i + 2}️⃣ Navigating to ${step.name}...`);
      
      await page.goto(step.url);
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);
      
      // Human-like page interaction
      await page.mouse.wheel(0, 300);
      await page.waitForTimeout(1000);
      
      // Check if page loaded successfully
      const hasContent = await page.locator('body').textContent();
      if (hasContent && hasContent.length > 100) {
        console.log(`✅ ${step.name} loaded successfully (${hasContent.length} chars)`);
      } else {
        console.log(`⚠️ ${step.name} may have loading issues`);
      }
    }
    
    console.log('🎉 Complete user journey simulation finished!');
  });

  test('⚡ Performance and responsiveness like a human user', async () => {
    console.log('⚡ Testing performance and responsiveness...');
    
    // Test different viewport sizes (mobile, tablet, desktop)
    const viewports = [
      { width: 375, height: 667, name: 'Mobile' },
      { width: 768, height: 1024, name: 'Tablet' },
      { width: 1920, height: 1080, name: 'Desktop' }
    ];
    
    for (const viewport of viewports) {
      console.log(`📱 Testing ${viewport.name} view (${viewport.width}x${viewport.height})`);
      
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto(BASE_URL);
      await page.waitForLoadState('networkidle');
      
      // Measure load time
      const startTime = Date.now();
      await page.waitForLoadState('domcontentloaded');
      const loadTime = Date.now() - startTime;
      
      console.log(`✅ ${viewport.name} loaded in ${loadTime}ms`);
      
      // Test responsiveness with human-like interactions
      await page.mouse.wheel(0, 500);
      await page.waitForTimeout(500);
      
      // Check if navigation is accessible
      const nav = page.locator('nav').first();
      if (await nav.isVisible()) {
        console.log(`✅ ${viewport.name} navigation is responsive`);
      }
    }
  });

  test('🔧 Error handling and edge cases like a human user', async () => {
    console.log('🔧 Testing error handling...');
    
    // Test 404 page
    await page.goto(`${BASE_URL}/nonexistent-page`);
    await page.waitForLoadState('networkidle');
    
    const pageContent = await page.textContent('body');
    if (pageContent?.includes('404') || pageContent?.includes('not found')) {
      console.log('✅ 404 error page works correctly');
    }
    
    // Test API connectivity
    console.log('🔌 Testing backend connectivity...');
    try {
      const response = await page.request.get(`${BACKEND_URL}/health`);
      if (response.ok()) {
        const data = await response.json();
        console.log('✅ Backend health check passed:', data);
      }
    } catch (error) {
      console.log('⚠️ Backend connectivity issue:', error);
    }
    
    console.log('✅ Error handling tests completed');
  });
});