import { test, expect } from '@playwright/test';

test.describe('Authentication Flow', () => {
  test('should login with valid credentials', async ({ page }) => {
    await page.goto('/app/auth/login');
    
    // Wait for the page to load
    await expect(page.locator('h1')).toContainText('Welcome Back');
    
    // Fill in login form with our test credentials
    await page.fill('input[name="username"]', 'demouser');
    await page.fill('input[name="password"]', 'Password123!');
    
    // Submit login form
    await page.click('button[type="submit"]');
    
    // Should redirect to dashboard
    await expect(page).toHaveURL('/app/dashboard');
    
    // Should show welcome message
    await expect(page.locator('h1')).toContainText('Good');
    await expect(page.locator('p')).toContainText('business today');
  });

  test('should show error for invalid credentials', async ({ page }) => {
    await page.goto('/app/auth/login');
    
    // Fill in invalid credentials
    await page.fill('input[name="username"]', 'invalid');
    await page.fill('input[name="password"]', 'invalid');
    
    // Submit login form
    await page.click('button[type="submit"]');
    
    // Should show error message
    await expect(page.locator('[role="alert"]')).toBeVisible();
  });

  test('should navigate to dashboard after login', async ({ page }) => {
    // Login first
    await page.goto('/app/auth/login');
    await page.fill('input[name="username"]', 'manager2024');
    await page.fill('input[name="password"]', 'Manager123@');
    await page.click('button[type="submit"]');
    
    // Wait for dashboard
    await expect(page).toHaveURL('/app/dashboard');
    
    // Check main navigation items are present
    await expect(page.locator('nav')).toContainText('Dashboard');
    await expect(page.locator('nav')).toContainText('Sales');
    await expect(page.locator('nav')).toContainText('Inventory');
    await expect(page.locator('nav')).toContainText('Finance');
  });
});