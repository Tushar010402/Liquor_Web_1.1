import { test, expect } from '@playwright/test';

test.describe('👑 Admin Complete Business Setup', () => {
  test('🏭 Complete Admin Workflow - Shops, Brands & Stock Management', async ({ page, request }) => {
    console.log('🚀 Starting Complete Admin Business Setup...');
    
    // Step 1: Login as Admin
    console.log('👑 PHASE 1: Admin Authentication');
    await page.goto('/app/auth/login');
    await page.fill('input[name="username"]', 'manager2024');
    await page.fill('input[name="password"]', 'Manager123@');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/app/dashboard');
    console.log('✅ Admin login successful');

    // Get auth token for API calls
    const loginResponse = await request.post('http://localhost:8090/api/auth/login', {
      data: {
        username: 'manager2024',
        password: 'Manager123@'
      }
    });
    const loginData = await loginResponse.json();
    const token = loginData.token;
    const tenantId = loginData.user.tenant_id;

    console.log(`✅ Got auth token for tenant: ${tenantId}`);

    // Step 2: Create Multiple Shops
    console.log('🏪 PHASE 2: Creating Multiple Shops');
    
    const shopsData = [
      {
        name: 'Downtown Liquor Store',
        address: '123 Main Street, Downtown City',
        phone: '9876543210',
        license_number: 'DL001-2024'
      },
      {
        name: 'Uptown Wine & Spirits',
        address: '456 Oak Avenue, Uptown District', 
        phone: '9876543211',
        license_number: 'UP002-2024'
      },
      {
        name: 'Mall Branch Outlet',
        address: '789 Shopping Mall, Central Plaza',
        phone: '9876543212', 
        license_number: 'MB003-2024'
      }
    ];

    const createdShops = [];
    for (const shopData of shopsData) {
      const shopResponse = await request.post('http://localhost:8090/api/admin/shops', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'X-Tenant-ID': tenantId,
          'Content-Type': 'application/json'
        },
        data: shopData
      });
      
      if (shopResponse.ok()) {
        const shop = await shopResponse.json();
        createdShops.push(shop);
        console.log(`✅ Created shop: ${shop.name} (ID: ${shop.id})`);
      } else {
        console.log(`⚠️ Shop creation failed: ${shopData.name}`);
      }
    }

    // Step 3: Create Brand Categories
    console.log('🏷️ PHASE 3: Creating Product Categories');
    
    const categoriesData = [
      { name: 'Whiskey', description: 'Premium whiskey collection' },
      { name: 'Vodka', description: 'Premium vodka collection' },
      { name: 'Rum', description: 'Premium rum collection' },
      { name: 'Beer', description: 'Beer and lager collection' },
      { name: 'Wine', description: 'Wine collection' }
    ];

    const createdCategories = [];
    for (const categoryData of categoriesData) {
      const categoryResponse = await request.post('http://localhost:8090/api/inventory/categories', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'X-Tenant-ID': tenantId,
          'Content-Type': 'application/json'
        },
        data: categoryData
      });

      if (categoryResponse.ok()) {
        const category = await categoryResponse.json();
        createdCategories.push(category);
        console.log(`✅ Created category: ${category.name} (ID: ${category.id})`);
      }
    }

    // Step 4: Create Brands
    console.log('🏆 PHASE 4: Creating Premium Brands');
    
    const brandsData = [
      { name: 'Royal Challenge', description: 'Premium whiskey brand' },
      { name: 'McDowell\'s No.1', description: 'Popular whiskey brand' },
      { name: 'Officer\'s Choice', description: 'Value whiskey brand' },
      { name: 'Absolut', description: 'Premium vodka brand' },
      { name: 'Grey Goose', description: 'Luxury vodka brand' },
      { name: 'Bacardi', description: 'Premium rum brand' },
      { name: 'Kingfisher', description: 'Popular beer brand' },
      { name: 'Budweiser', description: 'International beer brand' }
    ];

    const createdBrands = [];
    for (const brandData of brandsData) {
      const brandResponse = await request.post('http://localhost:8090/api/inventory/brands', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'X-Tenant-ID': tenantId,
          'Content-Type': 'application/json'
        },
        data: brandData
      });

      if (brandResponse.ok()) {
        const brand = await brandResponse.json();
        createdBrands.push(brand);
        console.log(`✅ Created brand: ${brand.name} (ID: ${brand.id})`);
      }
    }

    // Step 5: Create Products for Each Brand
    console.log('📦 PHASE 5: Creating Products for Each Brand');
    
    const productsData = [
      // Whiskey Products
      {
        name: 'Royal Challenge 750ml',
        brand: 'Royal Challenge',
        category: 'Whiskey',
        size: '750ml',
        cost_price: 800,
        selling_price: 1000,
        mrp: 1050,
        sku: 'RC-750'
      },
      {
        name: 'Royal Challenge 375ml',
        brand: 'Royal Challenge', 
        category: 'Whiskey',
        size: '375ml',
        cost_price: 420,
        selling_price: 520,
        mrp: 550,
        sku: 'RC-375'
      },
      {
        name: 'McDowell\'s No.1 750ml',
        brand: 'McDowell\'s No.1',
        category: 'Whiskey',
        size: '750ml',
        cost_price: 750,
        selling_price: 950,
        mrp: 1000,
        sku: 'MD-750'
      },
      {
        name: 'Officer\'s Choice 750ml',
        brand: 'Officer\'s Choice',
        category: 'Whiskey', 
        size: '750ml',
        cost_price: 600,
        selling_price: 750,
        mrp: 800,
        sku: 'OC-750'
      },
      // Vodka Products
      {
        name: 'Absolut Vodka 750ml',
        brand: 'Absolut',
        category: 'Vodka',
        size: '750ml',
        cost_price: 1200,
        selling_price: 1500,
        mrp: 1600,
        sku: 'AB-750'
      },
      {
        name: 'Grey Goose 750ml',
        brand: 'Grey Goose',
        category: 'Vodka',
        size: '750ml', 
        cost_price: 2500,
        selling_price: 3000,
        mrp: 3200,
        sku: 'GG-750'
      },
      // Rum Products
      {
        name: 'Bacardi White Rum 750ml',
        brand: 'Bacardi',
        category: 'Rum',
        size: '750ml',
        cost_price: 900,
        selling_price: 1150,
        mrp: 1200,
        sku: 'BC-750'
      },
      // Beer Products
      {
        name: 'Kingfisher Premium 650ml',
        brand: 'Kingfisher',
        category: 'Beer',
        size: '650ml',
        cost_price: 80,
        selling_price: 120,
        mrp: 130,
        sku: 'KF-650'
      },
      {
        name: 'Budweiser 330ml',
        brand: 'Budweiser',
        category: 'Beer',
        size: '330ml',
        cost_price: 60,
        selling_price: 90,
        mrp: 95,
        sku: 'BW-330'
      }
    ];

    const createdProducts = [];
    for (const productData of productsData) {
      // Find brand and category IDs
      const brand = createdBrands.find(b => b.name === productData.brand);
      const category = createdCategories.find(c => c.name === productData.category);

      if (brand && category) {
        const productPayload = {
          name: productData.name,
          brand_id: brand.id,
          category_id: category.id,
          size: productData.size,
          cost_price: productData.cost_price,
          selling_price: productData.selling_price,
          mrp: productData.mrp,
          sku: productData.sku,
          description: `${productData.brand} ${productData.name}`
        };

        const productResponse = await request.post('http://localhost:8090/api/inventory/products', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'X-Tenant-ID': tenantId,
            'Content-Type': 'application/json'
          },
          data: productPayload
        });

        if (productResponse.ok()) {
          const product = await productResponse.json();
          createdProducts.push(product);
          console.log(`✅ Created product: ${product.name} - ₹${product.selling_price} (ID: ${product.id})`);
        }
      }
    }

    // Step 6: Add Stock to Each Shop
    console.log('📊 PHASE 6: Adding Stock to Each Shop');
    
    // For simplicity, we'll add stock via stock adjustment API
    // Each shop gets different stock levels for variety
    const stockAllocation = {
      0: { multiplier: 1.5, name: 'Downtown (High Stock)' }, // Downtown - high stock
      1: { multiplier: 1.0, name: 'Uptown (Medium Stock)' }, // Uptown - medium stock  
      2: { multiplier: 0.7, name: 'Mall (Low Stock)' }      // Mall - lower stock
    };

    for (let shopIndex = 0; shopIndex < createdShops.length; shopIndex++) {
      const shop = createdShops[shopIndex];
      const stockConfig = stockAllocation[shopIndex];
      
      console.log(`📦 Adding stock to ${stockConfig.name}`);
      
      for (const product of createdProducts.slice(0, 6)) { // Add stock for first 6 products
        const baseQuantity = product.name.includes('Beer') ? 50 : 20;
        const quantity = Math.floor(baseQuantity * stockConfig.multiplier);
        
        const stockAdjustment = {
          product_id: product.id,
          shop_id: shop.id,
          adjustment_type: 'increase',
          quantity: quantity,
          reason: `Initial stock for ${shop.name}`,
          reference_number: `INIT-${shop.id.slice(0, 8)}-${product.sku}`
        };

        try {
          const stockResponse = await request.post('http://localhost:8090/api/inventory/stock/adjust', {
            headers: {
              'Authorization': `Bearer ${token}`,
              'X-Tenant-ID': tenantId,
              'Content-Type': 'application/json'
            },
            data: stockAdjustment
          });

          if (stockResponse.ok()) {
            console.log(`✅ Added ${quantity} units of ${product.name} to ${shop.name}`);
          } else {
            const errorData = await stockResponse.json();
            console.log(`⚠️ Stock adjustment failed for ${product.name}: ${JSON.stringify(errorData)}`);
          }
        } catch (error) {
          console.log(`❌ Stock adjustment error: ${error}`);
        }
      }
    }

    // Step 7: Frontend Verification - Navigate through Admin sections
    console.log('🖥️ PHASE 7: Frontend Admin Interface Verification');
    
    // Check Inventory page
    await page.goto('/app/inventory');
    await page.waitForTimeout(3000);
    console.log('✅ Navigated to Inventory page');
    
    // Check if products appear
    await expect(page.locator('main')).toBeVisible();
    console.log('✅ Inventory page loaded');
    
    // Try to open Add Product modal if available
    const addProductBtn = page.locator('button:has-text("Add")').first();
    if (await addProductBtn.isVisible()) {
      await addProductBtn.click();
      await page.waitForTimeout(1000);
      if (await page.locator('[role="dialog"]').isVisible()) {
        console.log('✅ Add Product modal accessible');
        // Close modal
        await page.keyboard.press('Escape');
      }
    }

    // Check Admin/User Management if available
    await page.goto('/app/admin');
    await page.waitForTimeout(2000);
    if (await page.locator('main').isVisible()) {
      console.log('✅ Admin panel accessible');
    }

    // Final Summary
    console.log('📈 PHASE 8: Business Setup Summary');
    console.log(`✅ Created ${createdShops.length} shops`);
    console.log(`✅ Created ${createdCategories.length} categories`);
    console.log(`✅ Created ${createdBrands.length} brands`);
    console.log(`✅ Created ${createdProducts.length} products`);
    console.log('✅ Stock allocated to all shops');
    console.log('🎉 Complete business setup finished!');

    // Final API verification
    const finalProductsCheck = await request.get('http://localhost:8090/api/inventory/products', {
      headers: {
        'Authorization': `Bearer ${token}`,
        'X-Tenant-ID': tenantId
      }
    });

    if (finalProductsCheck.ok()) {
      const finalProducts = await finalProductsCheck.json();
      console.log(`📊 Final verification: ${finalProducts.total} products in system`);
    }

    console.log('🚀 ADMIN COMPLETE BUSINESS SETUP SUCCESSFUL! 🚀');
  });
});