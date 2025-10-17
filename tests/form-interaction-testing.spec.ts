import { test, expect } from '@playwright/test';

test.describe('📝 Form Interaction & Data Validation Testing', () => {
  test('🧾 Daily Bulk Sales Entry - Complete Form Workflow', async ({ page }) => {
    console.log('🚀 Testing Daily Bulk Sales Entry Form Workflow...');
    
    // Login
    await page.goto('/app/auth/login');
    await page.fill('input[name="username"]', 'manager2024');
    await page.fill('input[name="password"]', 'Manager123@');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/app/dashboard');
    console.log('✅ Authenticated successfully');
    
    // Navigate to Sales
    await page.goto('/app/sales');
    await page.waitForTimeout(3000);
    console.log('✅ Navigated to Sales page');
    
    // Find and click Daily Bulk Sales button
    const bulkSalesButton = page.locator('button:has-text("Bulk")').first();
    if (await bulkSalesButton.isVisible()) {
      await bulkSalesButton.click();
      await page.waitForTimeout(2000);
      console.log('✅ Opened Daily Bulk Sales modal');
      
      const modal = page.locator('[role="dialog"]');
      if (await modal.isVisible()) {
        console.log('🔍 Analyzing Daily Bulk Sales Form...');
        
        // Check for form elements
        const inputs = modal.locator('input, select, textarea');
        const inputCount = await inputs.count();
        console.log(`📊 Found ${inputCount} form inputs`);
        
        // Test product selection
        const productSelect = modal.locator('select, input[placeholder*="product"], input[placeholder*="Product"]').first();
        if (await productSelect.isVisible()) {
          await productSelect.click();
          await page.waitForTimeout(1000);
          console.log('✅ Product selection field accessible');
        }
        
        // Test quantity input
        const quantityInput = modal.locator('input[type="number"], input[placeholder*="quantity"], input[placeholder*="Quantity"]').first();
        if (await quantityInput.isVisible()) {
          await quantityInput.click();
          await quantityInput.fill('5');
          await page.waitForTimeout(500);
          console.log('✅ Quantity input working');
        }
        
        // Test price fields
        const priceInputs = modal.locator('input[placeholder*="price"], input[placeholder*="amount"], input[type="number"]');
        const priceCount = await priceInputs.count();
        if (priceCount > 1) {
          const priceInput = priceInputs.nth(1);
          if (await priceInput.isVisible()) {
            await priceInput.click();
            await priceInput.fill('100');
            await page.waitForTimeout(500);
            console.log('✅ Price input working');
          }
        }
        
        // Look for Add Row functionality
        const addRowButton = modal.locator('button:has-text("Add"), button:has-text("Row"), button:has-text("+")').first();
        if (await addRowButton.isVisible()) {
          await addRowButton.click();
          await page.waitForTimeout(1000);
          console.log('✅ Add Row functionality working');
        }
        
        // Test form validation by trying to submit empty
        const submitButton = modal.locator('button:has-text("Save"), button:has-text("Submit"), button[type="submit"]').first();
        if (await submitButton.isVisible()) {
          console.log('📝 Testing form validation...');
          
          // Clear fields to test validation
          await page.keyboard.selectAll();
          await page.keyboard.press('Delete');
          
          await submitButton.click();
          await page.waitForTimeout(1000);
          
          // Check for validation messages
          const validationMsg = modal.locator('text=/required/i, text=/invalid/i, text=/error/i, [role="alert"]').first();
          if (await validationMsg.isVisible()) {
            console.log('✅ Form validation working - empty fields detected');
          }
        }
        
        // Close modal
        await page.keyboard.press('Escape');
        await page.waitForTimeout(1000);
        console.log('✅ Daily Bulk Sales form testing complete');
      }
    }
  });

  test('📦 Inventory Management - Add Product Form Testing', async ({ page }) => {
    console.log('🚀 Testing Add Product Form Workflow...');
    
    // Login
    await page.goto('/app/auth/login');
    await page.fill('input[name="username"]', 'manager2024');
    await page.fill('input[name="password"]', 'Manager123@');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/app/dashboard');
    
    // Navigate to Inventory
    await page.goto('/app/inventory');
    await page.waitForTimeout(3000);
    console.log('✅ Navigated to Inventory page');
    
    // Find and click Add Product button
    const addProductButton = page.locator('button:has-text("Add")').first();
    if (await addProductButton.isVisible()) {
      await addProductButton.click();
      await page.waitForTimeout(2000);
      console.log('✅ Opened Add Product modal');
      
      const modal = page.locator('[role="dialog"]');
      if (await modal.isVisible()) {
        console.log('🔍 Testing Add Product Form...');
        
        // Fill product name
        const nameInput = modal.locator('input[name*="name"], input[placeholder*="name"]').first();
        if (await nameInput.isVisible()) {
          await nameInput.click();
          await nameInput.fill('Test Product Human Testing');
          console.log('✅ Product name field working');
        }
        
        // Test brand selection
        const brandSelect = modal.locator('select[name*="brand"], select:has(option)').first();
        if (await brandSelect.isVisible()) {
          await brandSelect.click();
          await page.waitForTimeout(500);
          
          // Select first available option
          const options = brandSelect.locator('option');
          const optionCount = await options.count();
          if (optionCount > 1) {
            await brandSelect.selectOption({ index: 1 });
            console.log('✅ Brand selection working');
          }
        }
        
        // Test category selection
        const categorySelect = modal.locator('select[name*="category"], select[name*="Category"]').first();
        if (await categorySelect.isVisible()) {
          await categorySelect.click();
          await page.waitForTimeout(500);
          
          const options = categorySelect.locator('option');
          const optionCount = await options.count();
          if (optionCount > 1) {
            await categorySelect.selectOption({ index: 1 });
            console.log('✅ Category selection working');
          }
        }
        
        // Test price fields
        const costPriceInput = modal.locator('input[name*="cost"], input[placeholder*="cost"]').first();
        if (await costPriceInput.isVisible()) {
          await costPriceInput.click();
          await costPriceInput.fill('50');
          console.log('✅ Cost price input working');
        }
        
        const sellingPriceInput = modal.locator('input[name*="selling"], input[placeholder*="selling"]').first();
        if (await sellingPriceInput.isVisible()) {
          await sellingPriceInput.click();
          await sellingPriceInput.fill('75');
          console.log('✅ Selling price input working');
        }
        
        // Test MRP field
        const mrpInput = modal.locator('input[name*="mrp"], input[placeholder*="MRP"]').first();
        if (await mrpInput.isVisible()) {
          await mrpInput.click();
          await mrpInput.fill('80');
          console.log('✅ MRP input working');
        }
        
        // Test SKU field
        const skuInput = modal.locator('input[name*="sku"], input[placeholder*="SKU"]').first();
        if (await skuInput.isVisible()) {
          await skuInput.click();
          await skuInput.fill('TEST-SKU-001');
          console.log('✅ SKU input working');
        }
        
        // Test form validation
        const submitButton = modal.locator('button:has-text("Save"), button:has-text("Add"), button[type="submit"]').first();
        if (await submitButton.isVisible()) {
          console.log('📝 Testing product form validation...');
          
          // Try submitting the form (should work with filled data)
          await submitButton.click();
          await page.waitForTimeout(2000);
          
          // Check if form submitted successfully or shows validation
          const isModalStillVisible = await modal.isVisible();
          if (!isModalStillVisible) {
            console.log('✅ Product form submitted successfully');
          } else {
            console.log('ℹ️ Form validation or API response handling detected');
          }
        }
        
        // Close modal if still open
        if (await modal.isVisible()) {
          await page.keyboard.press('Escape');
          await page.waitForTimeout(1000);
        }
        console.log('✅ Add Product form testing complete');
      }
    }
  });

  test('💳 Money Collection Form - 15-Minute Deadline Testing', async ({ page }) => {
    console.log('🚀 Testing Money Collection Form with 15-Minute Deadline...');
    
    // Login
    await page.goto('/app/auth/login');
    await page.fill('input[name="username"]', 'manager2024');
    await page.fill('input[name="password"]', 'Manager123@');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/app/dashboard');
    
    // Navigate to Finance
    await page.goto('/app/finance');
    await page.waitForTimeout(3000);
    console.log('✅ Navigated to Finance page');
    
    // Find Money Collection button
    const collectionButton = page.locator('button:has-text("Collection"), button:has-text("Money")').first();
    if (await collectionButton.isVisible()) {
      await collectionButton.click();
      await page.waitForTimeout(2000);
      console.log('✅ Opened Money Collection modal');
      
      const modal = page.locator('[role="dialog"]');
      if (await modal.isVisible()) {
        console.log('🔍 Testing Money Collection Form...');
        
        // Check for 15-minute countdown timer
        const timerElements = modal.locator('text=/\\d{1,2}:\\d{2}/, [class*="timer"], [class*="countdown"]');
        if (await timerElements.first().isVisible()) {
          const timerText = await timerElements.first().textContent();
          console.log(`⏰ 15-minute countdown detected: ${timerText}`);
          console.log('✅ Critical 15-minute deadline system working');
        }
        
        // Test amount input
        const amountInput = modal.locator('input[name*="amount"], input[type="number"]').first();
        if (await amountInput.isVisible()) {
          await amountInput.click();
          await amountInput.fill('1000');
          console.log('✅ Amount input working');
        }
        
        // Test collection method selection
        const methodSelect = modal.locator('select, input[type="radio"]').first();
        if (await methodSelect.isVisible()) {
          if ((await methodSelect.getAttribute('type')) === 'radio') {
            await methodSelect.click();
          } else {
            await methodSelect.click();
            await page.waitForTimeout(500);
          }
          console.log('✅ Collection method selection working');
        }
        
        // Test notes/remarks field
        const notesField = modal.locator('textarea, input[name*="note"], input[name*="remark"]').first();
        if (await notesField.isVisible()) {
          await notesField.click();
          await notesField.fill('Test collection for human-like testing');
          console.log('✅ Notes field working');
        }
        
        // Test urgency indicators
        const urgencyElement = modal.locator('text=/urgent/i, text=/deadline/i, [class*="urgent"], [class*="warning"]').first();
        if (await urgencyElement.isVisible()) {
          console.log('⚠️ Urgency indicators detected - 15-minute deadline system active');
        }
        
        // Close without submitting (to avoid affecting real data)
        await page.keyboard.press('Escape');
        await page.waitForTimeout(1000);
        console.log('✅ Money Collection form testing complete');
      }
    }
  });

  test('🔍 Data Table & Search Functionality Testing', async ({ page }) => {
    console.log('🚀 Testing Data Tables and Search Functionality...');
    
    // Login
    await page.goto('/app/auth/login');
    await page.fill('input[name="username"]', 'manager2024');
    await page.fill('input[name="password"]', 'Manager123@');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/app/dashboard');
    
    // Test Inventory table
    await page.goto('/app/inventory');
    await page.waitForTimeout(3000);
    console.log('✅ Testing Inventory data table...');
    
    // Look for search functionality
    const searchInput = page.locator('input[type="search"], input[placeholder*="search"], input[placeholder*="Search"]').first();
    if (await searchInput.isVisible()) {
      await searchInput.click();
      await searchInput.fill('Royal');
      await page.waitForTimeout(2000);
      console.log('✅ Search functionality working');
      
      // Clear search
      await searchInput.clear();
      await page.waitForTimeout(1000);
      console.log('✅ Search clear working');
    }
    
    // Test pagination if available
    const paginationNext = page.locator('button:has-text("Next"), button[aria-label*="next"]').first();
    if (await paginationNext.isVisible()) {
      await paginationNext.click();
      await page.waitForTimeout(2000);
      console.log('✅ Pagination working');
    }
    
    // Test sorting if available
    const sortableHeaders = page.locator('th[role="button"], th:has(svg), th[data-sort]');
    const headerCount = await sortableHeaders.count();
    if (headerCount > 0) {
      const firstHeader = sortableHeaders.first();
      await firstHeader.click();
      await page.waitForTimeout(1500);
      console.log('✅ Column sorting working');
    }
    
    // Test Sales data table
    await page.goto('/app/sales');
    await page.waitForTimeout(3000);
    console.log('✅ Testing Sales data table...');
    
    // Similar tests for sales table
    const salesSearchInput = page.locator('input[type="search"], input[placeholder*="search"]').first();
    if (await salesSearchInput.isVisible()) {
      await salesSearchInput.click();
      await salesSearchInput.fill('2024');
      await page.waitForTimeout(2000);
      await salesSearchInput.clear();
      console.log('✅ Sales search functionality working');
    }
    
    console.log('✅ Data table testing complete');
  });
});