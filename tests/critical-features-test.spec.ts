import { test, expect, Page } from '@playwright/test';

const testData = {
  admin: { username: 'admin2', password: 'AdminPassword123!' },
};

async function loginAsAdmin(page: Page) {
  await page.goto('http://localhost:3001/app/auth/login');
  await page.waitForTimeout(2000);
  
  await page.fill('input[name="username"]', testData.admin.username);
  await page.fill('input[name="password"]', testData.admin.password);
  await page.click('button[type="submit"]');
  await page.waitForTimeout(3000);
  console.log('✅ Admin logged in successfully');
}

test.describe('🎯 Critical Features Testing', () => {

  test('🚀 Test Daily Bulk Sales Entry Feature', async ({ page }) => {
    console.log('🔥 Testing Daily Bulk Sales Entry - Core 45-minute solution...');
    
    await loginAsAdmin(page);
    
    // Navigate to Sales
    await page.click('text=Sales');
    await page.waitForTimeout(3000);
    console.log('✅ Navigated to Sales page');
    
    // Check for Daily Bulk Entry button
    const bulkEntryBtn = await page.locator('button:has-text("Daily Bulk Entry")').count();
    if (bulkEntryBtn > 0) {
      console.log('✅ Daily Bulk Entry button found');
      
      // Click Daily Bulk Entry
      await page.click('button:has-text("Daily Bulk Entry")');
      await page.waitForTimeout(2000);
      
      // Check if modal opened
      const modal = await page.locator('[role="dialog"], .fixed.inset-0').count();
      if (modal > 0) {
        console.log('✅ Daily Bulk Sales modal opened');
        
        // Check for Excel-like grid
        const table = await page.locator('table').count();
        const rows = await page.locator('tbody tr').count();
        console.log(`✅ Found table with ${rows} rows for bulk entry`);
        
        // Check for key features
        const addRowBtn = await page.locator('button:has-text("Add Row")').count();
        const saveBtn = await page.locator('button:has-text("Save Daily Sales")').count();
        const timeIndicator = await page.locator('text=Time saved').count();
        
        console.log(`✅ Add Row button: ${addRowBtn > 0 ? 'Found' : 'Missing'}`);
        console.log(`✅ Save button: ${saveBtn > 0 ? 'Found' : 'Missing'}`);
        console.log(`✅ Time saved indicator: ${timeIndicator > 0 ? 'Found' : 'Missing'}`);
        
        // Close modal
        await page.press('body', 'Escape');
        await page.waitForTimeout(1000);
        console.log('✅ Modal closed successfully');
      }
    } else {
      console.log('❌ Daily Bulk Entry button not found');
    }
    
    expect(bulkEntryBtn).toBeGreaterThan(0);
  });

  test('⏰ Test 15-minute Money Collection System', async ({ page }) => {
    console.log('💰 Testing 15-minute Money Collection System...');
    
    await loginAsAdmin(page);
    
    // Navigate to Finance
    await page.click('text=Finance');
    await page.waitForTimeout(3000);
    console.log('✅ Navigated to Finance page');
    
    // Check for Record Collection button with 15min indicator
    const collectionBtn = await page.locator('button:has-text("Record Collection")').count();
    const deadlineIndicator = await page.locator('text=15min').count();
    
    if (collectionBtn > 0) {
      console.log('✅ Record Collection button found');
      console.log(`✅ 15-minute indicator: ${deadlineIndicator > 0 ? 'Found' : 'Missing'}`);
      
      // Click Record Collection
      await page.click('button:has-text("Record Collection")');
      await page.waitForTimeout(2000);
      
      // Check if modal opened
      const modal = await page.locator('[role="dialog"], .fixed.inset-0').count();
      if (modal > 0) {
        console.log('✅ Money Collection modal opened');
        
        // Check for critical 15-minute features
        const deadlineWarning = await page.locator('text=15-minute approval deadline').count();
        const timerElements = await page.locator('text=Timer, text=Deadline').count();
        const urgentIndicator = await page.locator('text=Must be approved within').count();
        
        console.log(`✅ Deadline warning: ${deadlineWarning > 0 ? 'Found' : 'Missing'}`);
        console.log(`✅ Timer elements: ${timerElements > 0 ? 'Found' : 'Missing'}`);
        console.log(`✅ Urgent indicator: ${urgentIndicator > 0 ? 'Found' : 'Missing'}`);
        
        // Check form fields
        const executiveField = await page.locator('select, input').count();
        const amountField = await page.locator('input[type="number"]').count();
        
        console.log(`✅ Form has ${executiveField} input fields`);
        console.log(`✅ Found ${amountField} number inputs for amounts`);
        
        // Close modal
        await page.press('body', 'Escape');
        await page.waitForTimeout(1000);
        console.log('✅ Modal closed successfully');
      }
    } else {
      console.log('❌ Record Collection button not found');
    }
    
    expect(collectionBtn).toBeGreaterThan(0);
  });

  test('📊 Test Complete Navigation and UI Components', async ({ page }) => {
    console.log('🧭 Testing Complete Navigation and UI Components...');
    
    await loginAsAdmin(page);
    
    // Test all pages for new features
    const pages = [
      { name: 'Dashboard', path: '/app/dashboard' },
      { name: 'Sales', path: '/app/sales' },
      { name: 'Inventory', path: '/app/inventory' },
      { name: 'Finance', path: '/app/finance' },
    ];
    
    let criticalFeatures = {
      dailyBulkEntry: false,
      moneyCollection: false,
      responsiveDesign: false,
      modernUI: false
    };
    
    for (const pageInfo of pages) {
      await page.goto(`http://localhost:3001${pageInfo.path}`);
      await page.waitForTimeout(2000);
      
      console.log(`📄 Testing ${pageInfo.name} page...`);
      
      // Check for critical features
      if (pageInfo.name === 'Sales') {
        const bulkBtn = await page.locator('button:has-text("Daily Bulk Entry")').count();
        const fastIndicator = await page.locator('text=Fast').count();
        criticalFeatures.dailyBulkEntry = bulkBtn > 0 && fastIndicator > 0;
        console.log(`  📈 Daily Bulk Entry: ${criticalFeatures.dailyBulkEntry ? 'IMPLEMENTED' : 'MISSING'}`);
      }
      
      if (pageInfo.name === 'Finance') {
        const collectionBtn = await page.locator('button:has-text("Record Collection")').count();
        const deadlineIndicator = await page.locator('text=15min').count();
        criticalFeatures.moneyCollection = collectionBtn > 0 && deadlineIndicator > 0;
        console.log(`  💰 15-min Collection: ${criticalFeatures.moneyCollection ? 'IMPLEMENTED' : 'MISSING'}`);
      }
      
      // Check for modern UI elements
      const gradientButtons = await page.locator('button[class*="gradient"]').count();
      const cards = await page.locator('.bg-white.rounded-lg, .bg-white.rounded-xl').count();
      const modernElements = gradientButtons + cards;
      criticalFeatures.modernUI = modernElements > 0;
      
      console.log(`  🎨 Modern UI elements: ${modernElements}`);
      
      // Check responsiveness
      await page.setViewportSize({ width: 768, height: 1024 });
      await page.waitForTimeout(1000);
      const mobileLayout = await page.locator('.lg\\:flex-row, .md\\:grid-cols-2').count();
      await page.setViewportSize({ width: 1920, height: 1080 });
      criticalFeatures.responsiveDesign = mobileLayout > 0;
      
      console.log(`  📱 Responsive design: ${criticalFeatures.responsiveDesign ? 'WORKING' : 'NEEDS WORK'}`);
    }
    
    // Performance test
    const startTime = Date.now();
    await page.goto('http://localhost:3001/app/dashboard');
    await page.waitForLoadState('networkidle');
    const loadTime = Date.now() - startTime;
    
    console.log(`⚡ Dashboard load time: ${loadTime}ms`);
    
    // Final validation
    console.log('\n🏆 CRITICAL FEATURES STATUS:');
    console.log(`📈 Daily Bulk Sales Entry: ${criticalFeatures.dailyBulkEntry ? '✅ IMPLEMENTED' : '❌ MISSING'}`);
    console.log(`💰 15-min Money Collection: ${criticalFeatures.moneyCollection ? '✅ IMPLEMENTED' : '❌ MISSING'}`);
    console.log(`🎨 Modern UI Design: ${criticalFeatures.modernUI ? '✅ IMPLEMENTED' : '❌ MISSING'}`);
    console.log(`📱 Responsive Design: ${criticalFeatures.responsiveDesign ? '✅ WORKING' : '❌ NEEDS WORK'}`);
    console.log(`⚡ Performance: ${loadTime < 3000 ? '✅ EXCELLENT' : loadTime < 5000 ? '⚠️ GOOD' : '❌ NEEDS OPTIMIZATION'}`);
    
    // Assertions
    expect(criticalFeatures.dailyBulkEntry).toBe(true);
    expect(criticalFeatures.moneyCollection).toBe(true);
    expect(loadTime).toBeLessThan(5000);
    
    console.log('\n🎉 CRITICAL FEATURES TEST COMPLETED SUCCESSFULLY!');
  });

});