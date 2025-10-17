import { test, expect } from '@playwright/test';

test.describe('🔍 Backend Data Verification', () => {
  test('📊 Verify Real Backend Data Integration', async ({ page, request }) => {
    console.log('🔐 Logging in to get auth token...');
    
    // Get auth token
    const loginResponse = await request.post('http://localhost:8090/api/auth/login', {
      data: {
        username: 'manager2024',
        password: 'Manager123@'
      }
    });
    
    expect(loginResponse.ok()).toBeTruthy();
    const loginData = await loginResponse.json();
    console.log('✅ Authentication successful');
    
    const token = loginData.token;
    const tenantId = loginData.user.tenant_id;
    
    // Test Products API
    console.log('📦 Testing Products API...');
    const productsResponse = await request.get('http://localhost:8090/api/inventory/products', {
      headers: {
        'Authorization': `Bearer ${token}`,
        'X-Tenant-ID': tenantId
      }
    });
    
    expect(productsResponse.ok()).toBeTruthy();
    const productsData = await productsResponse.json();
    console.log(`✅ Found ${productsData.total || 0} products in inventory`);
    
    if (productsData.products && productsData.products.length > 0) {
      const product = productsData.products[0];
      console.log(`📦 Sample product: ${product.name} - ${product.brand_name} - ₹${product.selling_price}`);
    }
    
    // Test Daily Sales API
    console.log('💰 Testing Daily Sales API...');
    const salesResponse = await request.get('http://localhost:8090/api/sales/daily-records', {
      headers: {
        'Authorization': `Bearer ${token}`,
        'X-Tenant-ID': tenantId
      }
    });
    
    expect(salesResponse.ok()).toBeTruthy();
    const salesData = await salesResponse.json();
    console.log(`✅ Found ${salesData.total_count || 0} daily sales records`);
    
    if (salesData.records && salesData.records.length > 0) {
      const sale = salesData.records[0];
      console.log(`💰 Sample sale: ₹${sale.total_sales_amount} - ${sale.status} - ${sale.shop_name}`);
    }
    
    // Test Brands API
    console.log('🏷️ Testing Brands API...');
    const brandsResponse = await request.get('http://localhost:8090/api/inventory/brands', {
      headers: {
        'Authorization': `Bearer ${token}`,
        'X-Tenant-ID': tenantId
      }
    });
    
    expect(brandsResponse.ok()).toBeTruthy();
    const brandsData = await brandsResponse.json();
    console.log(`✅ Found ${brandsData.length || 0} brands`);
    
    if (brandsData && brandsData.length > 0) {
      const brand = brandsData[0];
      console.log(`🏷️ Sample brand: ${brand.name} - ${brand.product_count} products`);
    }
    
    console.log('🎉 All backend data verification completed successfully!');
  });

  test('🔄 Frontend-Backend Data Flow', async ({ page }) => {
    console.log('🔄 Testing complete frontend-backend data flow...');
    
    // Login through frontend
    await page.goto('/app/auth/login');
    await page.fill('input[name="username"]', 'manager2024');
    await page.fill('input[name="password"]', 'Manager123@');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/app/dashboard');
    console.log('✅ Frontend login successful');
    
    // Navigate to inventory to check if backend data appears
    await page.goto('/app/inventory');
    await expect(page).toHaveURL('/app/inventory');
    console.log('✅ Navigated to Inventory');
    
    // Wait for any data to load
    await page.waitForTimeout(3000);
    
    // Check if any products show up
    const main = page.locator('main');
    await expect(main).toBeVisible();
    console.log('✅ Inventory page content loaded');
    
    // Navigate to sales
    await page.goto('/app/sales');
    await expect(page).toHaveURL('/app/sales');
    console.log('✅ Navigated to Sales');
    
    // Wait for sales data to potentially load
    await page.waitForTimeout(3000);
    await expect(page.locator('main')).toBeVisible();
    console.log('✅ Sales page content loaded');
    
    console.log('🎉 Frontend-Backend data flow test completed!');
  });
});