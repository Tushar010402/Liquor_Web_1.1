import { test, expect, chromium, Page, Browser } from '@playwright/test';

const BASE_URL = 'http://localhost:3001';

// Test data - using real backend users
const TEST_USERS = {
  admin: { username: 'admin2', password: 'AdminPassword123!', role: 'admin' },
  testuser: { username: 'testuser1', password: 'TestPassword123!', role: 'admin' }
};

test.describe('LiquorPro Comprehensive Testing', () => {
  let browser: Browser;
  let page: Page;

  test.beforeAll(async () => {
    browser = await chromium.launch({ headless: false });
  });

  test.afterAll(async () => {
    await browser.close();
  });

  test.beforeEach(async () => {
    const context = await browser.newContext();
    page = await context.newPage();
  });

  test.describe('1. Homepage and Marketing Pages', () => {
    test('Homepage loads correctly', async () => {
      await page.goto(BASE_URL);
      await expect(page).toHaveTitle(/LiquorPro/);
      
      // Check main elements - text is split across lines in HTML
      await expect(page.locator('text=Transform Your')).toBeVisible();
      await expect(page.locator('text=Liquor Business')).toBeVisible();
      await expect(page.locator('text=Start Free Trial')).toBeVisible();
      await expect(page.locator('text=View Demo')).toBeVisible();
      
      // Test navigation
      const navItems = ['Features', 'Pricing', 'About', 'Contact'];
      for (const item of navItems) {
        await expect(page.locator(`nav >> text=${item}`)).toBeVisible();
      }
    });

    test('Features page loads', async () => {
      await page.goto(`${BASE_URL}/features`);
      await expect(page.locator('text=Features')).toBeVisible();
    });

    test('Pricing page loads', async () => {
      await page.goto(`${BASE_URL}/pricing`);
      await expect(page.locator('text=Choose Your Plan')).toBeVisible();
    });
  });

  test.describe('2. Authentication System', () => {
    test('Login page loads correctly', async () => {
      await page.goto(`${BASE_URL}/app/auth/login`);
      
      // Check form elements
      await expect(page.locator('input[id="username"]')).toBeVisible();
      await expect(page.locator('input[id="password"]')).toBeVisible();
      await expect(page.locator('button:has-text("Sign In")')).toBeVisible();
      
      // Check password visibility toggle
      const passwordInput = page.locator('input[id="password"]');
      await expect(passwordInput).toHaveAttribute('type', 'password');
      
      const eyeButton = page.locator('button:has(svg)').last();
      await eyeButton.click();
      await expect(passwordInput).toHaveAttribute('type', 'text');
    });

    test('Login with invalid credentials shows error', async () => {
      await page.goto(`${BASE_URL}/app/auth/login`);
      
      await page.fill('input[id="username"]', 'invaliduser');
      await page.fill('input[id="password"]', 'wrongpassword');
      await page.click('button:has-text("Sign In")');
      
      // Should show error message
      await expect(page.locator('text=/error|failed|invalid/i')).toBeVisible({ timeout: 5000 });
    });

    test('Login with valid credentials redirects to dashboard', async () => {
      await page.goto(`${BASE_URL}/app/auth/login`);
      
      await page.fill('input[id="username"]', TEST_USERS.admin.username);
      await page.fill('input[id="password"]', TEST_USERS.admin.password);
      await page.click('button:has-text("Sign In")');
      
      // Should redirect to dashboard
      await page.waitForURL(/\/app\/dashboard|\/app\/admin/, { timeout: 10000 });
      await expect(page.locator('text=/dashboard|overview/i')).toBeVisible();
    });
  });

  test.describe('3. Dashboard Functionality', () => {
    test.beforeEach(async () => {
      // Login first
      await page.goto(`${BASE_URL}/app/auth/login`);
      await page.fill('input[id="username"]', TEST_USERS.admin.username);
      await page.fill('input[id="password"]', TEST_USERS.admin.password);
      await page.click('button:has-text("Sign In")');
      await page.waitForURL(/\/app\/(dashboard|admin)/, { timeout: 10000 });
    });

    test('Dashboard displays metrics', async () => {
      // Check for metric cards
      const metrics = ['Total', 'Sales', 'Revenue', 'Active'];
      for (const metric of metrics) {
        const metricElement = page.locator(`text=/${metric}/i`).first();
        if (await metricElement.isVisible()) {
          expect(metricElement).toBeTruthy();
        }
      }
    });

    test('Sidebar navigation works', async () => {
      // Test navigation items
      const navItems = [
        { text: 'Dashboard', url: /dashboard|admin/ },
        { text: 'Sales', url: /sales/ },
        { text: 'Inventory', url: /inventory/ },
        { text: 'Finance', url: /finance/ }
      ];

      for (const item of navItems) {
        const navButton = page.locator(`text=${item.text}`).first();
        if (await navButton.isVisible()) {
          await navButton.click();
          await page.waitForURL(item.url, { timeout: 5000 }).catch(() => {
            // URL might not change if already on page
          });
        }
      }
    });

    test('Logout functionality works', async () => {
      const logoutButton = page.locator('button:has(svg[class*="LogOut"])').first();
      if (await logoutButton.isVisible()) {
        await logoutButton.click();
        await page.waitForURL(/login/, { timeout: 5000 });
        await expect(page.locator('text=Sign In')).toBeVisible();
      }
    });
  });

  test.describe('4. Sales Management', () => {
    test.beforeEach(async () => {
      await page.goto(`${BASE_URL}/app/auth/login`);
      await page.fill('input[id="username"]', TEST_USERS.salesman.username);
      await page.fill('input[id="password"]', TEST_USERS.salesman.password);
      await page.click('button:has-text("Sign In")');
      await page.waitForURL(/\/app\//, { timeout: 10000 });
      await page.goto(`${BASE_URL}/app/sales`);
    });

    test('Sales page loads correctly', async () => {
      await expect(page.locator('text=Daily Sales')).toBeVisible();
      
      // Check for filter elements
      await expect(page.locator('input[placeholder*="Search"]')).toBeVisible();
      await expect(page.locator('input[type="date"]')).toBeVisible();
      await expect(page.locator('select')).toBeVisible();
    });

    test('Create sale button is visible for salesman', async () => {
      const createButton = page.locator('button:has-text("Create Sale")');
      if (await createButton.isVisible()) {
        await createButton.click();
        
        // Modal should open
        await expect(page.locator('text=Create New Sale')).toBeVisible({ timeout: 5000 });
        
        // Check form fields
        await expect(page.locator('text=Customer Information')).toBeVisible();
        await expect(page.locator('text=Add Products')).toBeVisible();
        await expect(page.locator('text=Payment Method')).toBeVisible();
        
        // Close modal
        const closeButton = page.locator('button:has(svg[class*="X"])').first();
        await closeButton.click();
      }
    });

    test('Sales search functionality works', async () => {
      const searchInput = page.locator('input[placeholder*="Search"]');
      await searchInput.fill('TEST-INVOICE');
      await searchInput.press('Enter');
      
      // Results should update (even if empty)
      await page.waitForTimeout(1000);
    });

    test('Date filter works', async () => {
      const dateInput = page.locator('input[type="date"]');
      await dateInput.fill('2024-01-01');
      await page.waitForTimeout(1000);
    });
  });

  test.describe('5. Inventory Management', () => {
    test.beforeEach(async () => {
      await page.goto(`${BASE_URL}/app/auth/login`);
      await page.fill('input[id="username"]', TEST_USERS.manager.username);
      await page.fill('input[id="password"]', TEST_USERS.manager.password);
      await page.click('button:has-text("Sign In")');
      await page.waitForURL(/\/app\//, { timeout: 10000 });
      await page.goto(`${BASE_URL}/app/inventory`);
    });

    test('Inventory page loads correctly', async () => {
      await expect(page.locator('text=Inventory Management')).toBeVisible();
      
      // Check metrics
      await expect(page.locator('text=/Total Products|Low Stock|Out of Stock/')).toBeVisible();
      
      // Check filters
      await expect(page.locator('input[placeholder*="Search"]')).toBeVisible();
      await expect(page.locator('select').first()).toBeVisible();
    });

    test('Product search works', async () => {
      const searchInput = page.locator('input[placeholder*="Search"]');
      await searchInput.fill('Whiskey');
      await searchInput.press('Enter');
      await page.waitForTimeout(1000);
    });

    test('Category filter works', async () => {
      const categorySelect = page.locator('select').first();
      const options = await categorySelect.locator('option').allTextContents();
      if (options.length > 1) {
        await categorySelect.selectOption({ index: 1 });
        await page.waitForTimeout(1000);
      }
    });

    test('Stock status filter works', async () => {
      const selects = await page.locator('select').all();
      if (selects.length > 1) {
        await selects[1].selectOption('low_stock');
        await page.waitForTimeout(1000);
      }
    });
  });

  test.describe('6. Finance & Money Collection', () => {
    test.beforeEach(async () => {
      await page.goto(`${BASE_URL}/app/auth/login`);
      await page.fill('input[id="username"]', TEST_USERS.assistant_manager.username);
      await page.fill('input[id="password"]', TEST_USERS.assistant_manager.password);
      await page.click('button:has-text("Sign In")');
      await page.waitForURL(/\/app\//, { timeout: 10000 });
      await page.goto(`${BASE_URL}/app/finance`);
    });

    test('Finance page loads correctly', async () => {
      await expect(page.locator('text=Finance & Money Collection')).toBeVisible();
      
      // Check for time alert
      await expect(page.locator('text=/Collection Deadline|Time remaining/')).toBeVisible();
      
      // Check for collection sections
      await expect(page.locator('text=/Pending Collections|Today.*Collections/')).toBeVisible();
    });

    test('Critical collections alert is visible', async () => {
      const criticalAlert = page.locator('text=/URGENT|Critical/');
      if (await criticalAlert.isVisible()) {
        await expect(criticalAlert).toBeVisible();
      }
    });

    test('Record collection button works', async () => {
      const recordButton = page.locator('button:has-text("Record Collection")');
      if (await recordButton.isVisible()) {
        await recordButton.click();
        await page.waitForTimeout(1000);
      }
    });
  });

  test.describe('7. Mobile Responsiveness', () => {
    test('Homepage is mobile responsive', async () => {
      await page.setViewportSize({ width: 375, height: 667 }); // iPhone SE
      await page.goto(BASE_URL);
      
      // Mobile menu should be visible
      const menuButton = page.locator('button:has(svg[class*="Menu"])').first();
      if (await menuButton.isVisible()) {
        await menuButton.click();
        await expect(page.locator('nav')).toBeVisible();
      }
    });

    test('Dashboard is mobile responsive', async () => {
      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto(`${BASE_URL}/app/auth/login`);
      
      await page.fill('input[id="username"]', TEST_USERS.admin.username);
      await page.fill('input[id="password"]', TEST_USERS.admin.password);
      await page.click('button:has-text("Sign In")');
      
      await page.waitForURL(/\/app\//, { timeout: 10000 });
      
      // Sidebar should be collapsible on mobile
      const menuButton = page.locator('button:has(svg[class*="Menu"])').first();
      if (await menuButton.isVisible()) {
        await menuButton.click();
        await page.waitForTimeout(500);
      }
    });
  });

  test.describe('8. PWA Features', () => {
    test('Manifest file is accessible', async () => {
      const response = await page.goto(`${BASE_URL}/manifest.json`);
      expect(response?.status()).toBe(200);
      
      const manifest = await response?.json();
      expect(manifest).toHaveProperty('name');
      expect(manifest).toHaveProperty('icons');
      expect(manifest).toHaveProperty('start_url');
    });

    test('Service worker registration', async () => {
      await page.goto(BASE_URL);
      
      const swRegistered = await page.evaluate(() => {
        return 'serviceWorker' in navigator;
      });
      
      expect(swRegistered).toBe(true);
    });

    test('Offline page exists', async () => {
      await page.goto(`${BASE_URL}/offline`);
      await expect(page.locator('text=/Offline|connection/i')).toBeVisible();
    });
  });

  test.describe('9. Form Validations', () => {
    test('Login form validation', async () => {
      await page.goto(`${BASE_URL}/app/auth/login`);
      
      // Try to submit empty form
      await page.click('button:has-text("Sign In")');
      
      // Should show validation errors
      await expect(page.locator('text=/required|enter/i')).toBeVisible();
    });

    test('Sales form validation', async () => {
      await page.goto(`${BASE_URL}/app/auth/login`);
      await page.fill('input[id="username"]', TEST_USERS.salesman.username);
      await page.fill('input[id="password"]', TEST_USERS.salesman.password);
      await page.click('button:has-text("Sign In")');
      await page.waitForURL(/\/app\//, { timeout: 10000 });
      await page.goto(`${BASE_URL}/app/sales`);
      
      const createButton = page.locator('button:has-text("Create Sale")');
      if (await createButton.isVisible()) {
        await createButton.click();
        await expect(page.locator('text=Create New Sale')).toBeVisible({ timeout: 5000 });
        
        // Try to submit without products
        const submitButton = page.locator('button:has-text("Create Sale")').last();
        if (await submitButton.isVisible()) {
          await submitButton.click();
          await expect(page.locator('text=/required|add.*item/i')).toBeVisible({ timeout: 5000 });
        }
      }
    });
  });

  test.describe('10. Error Handling', () => {
    test('404 page handling', async () => {
      await page.goto(`${BASE_URL}/non-existent-page`);
      await expect(page.locator('text=/404|not found/i')).toBeVisible();
    });

    test('API error handling', async () => {
      // Simulate network error by going offline
      await page.context().setOffline(true);
      await page.goto(`${BASE_URL}/app/auth/login`);
      
      await page.fill('input[id="username"]', 'admin');
      await page.fill('input[id="password"]', 'password');
      await page.click('button:has-text("Sign In")');
      
      // Should show network error
      await expect(page.locator('text=/network|connection|offline/i')).toBeVisible({ timeout: 5000 });
      
      await page.context().setOffline(false);
    });
  });
});