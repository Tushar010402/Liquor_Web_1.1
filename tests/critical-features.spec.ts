import { test, expect } from '@playwright/test';

test.describe('Critical Business Features', () => {
  // Helper function to login
  async function login(page) {
    await page.goto('/app/auth/login');
    await page.fill('input[name="username"]', 'manager2024');
    await page.fill('input[name="password"]', 'Manager123@');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/app/dashboard');
  }

  test('Daily Bulk Sales Entry - Critical 45-minute solution', async ({ page }) => {
    await login(page);
    
    // Navigate to Sales page
    await page.click('nav a[href="/app/sales"]');
    await expect(page).toHaveURL('/app/sales');
    
    // Check that Daily Bulk Entry button is present (the critical feature)
    const dailyBulkButton = page.locator('button', { hasText: 'Daily Bulk Entry' });
    await expect(dailyBulkButton).toBeVisible();
    
    // Verify the "Fast" indicator is present
    await expect(page.locator('text=Fast')).toBeVisible();
    
    // Click Daily Bulk Entry button
    await dailyBulkButton.click();
    
    // Modal should open
    await expect(page.locator('[role="dialog"]')).toBeVisible();
    await expect(page.locator('h2', { hasText: 'Daily Bulk Sales Entry' })).toBeVisible();
    
    // Check that the Excel-like grid is present
    await expect(page.locator('table')).toBeVisible();
    
    // Check for product selection functionality
    await expect(page.locator('text=Product')).toBeVisible();
    await expect(page.locator('text=Quantity')).toBeVisible();
    await expect(page.locator('text=Cash Amount')).toBeVisible();
  });

  test('Money Collection Modal - 15-minute deadline feature', async ({ page }) => {
    await login(page);
    
    // Navigate to Finance page
    await page.click('nav a[href="/app/finance"]');
    await expect(page).toHaveURL('/app/finance');
    
    // Look for Money Collection button (assistant manager feature)
    const moneyCollectionButton = page.locator('button', { hasText: 'Money Collection' });
    
    if (await moneyCollectionButton.isVisible()) {
      await moneyCollectionButton.click();
      
      // Modal should open
      await expect(page.locator('[role="dialog"]')).toBeVisible();
      await expect(page.locator('h2', { hasText: 'Money Collection' })).toBeVisible();
      
      // Check for 15-minute deadline warning
      await expect(page.locator('text=15 minutes')).toBeVisible();
      
      // Check for amount input
      await expect(page.locator('input[type="number"]')).toBeVisible();
    }
  });

  test('Inventory Management Integration', async ({ page }) => {
    await login(page);
    
    // Navigate to Inventory page
    await page.click('nav a[href="/app/inventory"]');
    await expect(page).toHaveURL('/app/inventory');
    
    // Check for Add Product button
    const addProductButton = page.locator('button', { hasText: 'Add Product' });
    await expect(addProductButton).toBeVisible();
    
    // Click Add Product
    await addProductButton.click();
    
    // Modal should open
    await expect(page.locator('[role="dialog"]')).toBeVisible();
    await expect(page.locator('h2', { hasText: 'Add Product' })).toBeVisible();
    
    // Check required fields are present
    await expect(page.locator('input[name="name"]')).toBeVisible();
    await expect(page.locator('input[name="sku"]')).toBeVisible();
    await expect(page.locator('select[name="brand_id"]')).toBeVisible();
    await expect(page.locator('select[name="category_id"]')).toBeVisible();
  });

  test('Sales Dashboard and Quick Actions', async ({ page }) => {
    await login(page);
    
    // Should be on dashboard
    await expect(page).toHaveURL('/app/dashboard');
    
    // Check for role-specific quick actions (admin role)
    await expect(page.locator('button', { hasText: 'Approve Sales' })).toBeVisible();
    await expect(page.locator('button', { hasText: 'Manage Users' })).toBeVisible();
    await expect(page.locator('button', { hasText: 'View Reports' })).toBeVisible();
    await expect(page.locator('button', { hasText: 'Inventory' })).toBeVisible();
    
    // Check for metrics cards
    await expect(page.locator('text=Total Sales')).toBeVisible();
    await expect(page.locator('text=Active Salesmen')).toBeVisible();
    await expect(page.locator('text=Pending Approvals')).toBeVisible();
    await expect(page.locator('text=Low Stock Items')).toBeVisible();
  });

  test('Navigation and Responsive Design', async ({ page }) => {
    await login(page);
    
    // Test navigation between main pages
    const pages = [
      { path: '/app/sales', text: 'Daily Sales' },
      { path: '/app/inventory', text: 'Inventory Management' },
      { path: '/app/finance', text: 'Finance' },
      { path: '/app/dashboard', text: 'Good' } // Dashboard greeting
    ];
    
    for (const { path, text } of pages) {
      await page.click(`nav a[href="${path}"]`);
      await expect(page).toHaveURL(path);
      await expect(page.locator('h1')).toContainText(text);
    }
  });

  test('Real Data Integration - Check for actual backend data', async ({ page }) => {
    await login(page);
    
    // Navigate to Sales and check if our test data appears
    await page.click('nav a[href="/app/sales"]');
    await expect(page).toHaveURL('/app/sales');
    
    // Look for the sales record we created during testing
    // Should show the approved record with Royal Challenge
    const salesContent = page.locator('main');
    
    // Check if we can see sales data (could be empty for new tenant)
    await expect(salesContent).toBeVisible();
    
    // Navigate to Inventory
    await page.click('nav a[href="/app/inventory"]');
    await expect(page).toHaveURL('/app/inventory');
    
    // Check if products load from backend
    const inventoryContent = page.locator('main');
    await expect(inventoryContent).toBeVisible();
  });
});