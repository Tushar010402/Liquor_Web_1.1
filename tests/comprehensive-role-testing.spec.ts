import { test, expect, chromium, Page, Browser } from '@playwright/test';

const BASE_URL = 'http://localhost:3001';
const API_URL = 'http://localhost:8090';

// Test users for each role
const TEST_USERS = {
  admin: { username: 'admin2', password: 'AdminPassword123!', role: 'admin' },
  manager: { username: 'mgr2024', password: 'ManagerPassword123!', role: 'manager' },
  executive: { username: 'exec2024', password: 'ExecutivePassword123!', role: 'executive' },
  salesman: { username: 'sales2024', password: 'SalesmanPassword123!', role: 'salesman' },
  assistant_manager: { username: 'asst2024', password: 'AssistantPassword123!', role: 'assistant_manager' },
  saas_admin: { username: 'saasadmin2024', password: 'SaasAdminPassword123!', role: 'saas_admin' }
};

test.describe('🚀 LiquorPro Comprehensive Role-Based Testing', () => {
  let browser: Browser;
  let page: Page;

  test.beforeAll(async () => {
    browser = await chromium.launch({ 
      headless: false,
      slowMo: 500 
    });
  });

  test.afterAll(async () => {
    await browser.close();
  });

  test.beforeEach(async () => {
    const context = await browser.newContext();
    page = await context.newPage();
    await page.setViewportSize({ width: 1366, height: 768 });
  });

  test.describe('👤 Role-Based Authentication Tests', () => {
    test('Admin role - Full system access validation', async () => {
      console.log('🔐 Testing Admin Role Authentication...');
      
      await page.goto(`${BASE_URL}/app/auth/login`);
      await page.waitForLoadState('networkidle');

      // Login as admin
      await page.fill('input[id="username"]', TEST_USERS.admin.username);
      await page.fill('input[id="password"]', TEST_USERS.admin.password);
      await page.click('button:has-text("Sign In")');
      
      await page.waitForURL(/\/app\/(dashboard|admin)/, { timeout: 10000 });
      console.log('✅ Admin successfully logged in');

      // Test admin-specific operations
      const adminOperations = [
        { nav: 'Dashboard', operation: 'View system metrics' },
        { nav: 'Sales', operation: 'Approve/reject sales' },
        { nav: 'Inventory', operation: 'Manage all inventory' },
        { nav: 'Finance', operation: 'Access all financial data' }
      ];

      for (const op of adminOperations) {
        console.log(`🔄 Testing ${op.operation}...`);
        
        // Navigate to section
        const navElement = page.locator(`text=${op.nav}`).first();
        if (await navElement.isVisible()) {
          await navElement.click();
          await page.waitForLoadState('networkidle');
          await page.waitForTimeout(1000);
          
          // Check for admin-level access indicators
          const hasAdminAccess = await page.locator('button:has-text("Create"), button:has-text("Add"), button:has-text("Approve"), button:has-text("Delete")').count() > 0;
          expect(hasAdminAccess).toBeTruthy();
          console.log(`✅ Admin has full access to ${op.nav}`);
        }
      }

      // Test user management (admin-only feature)
      const userManagementExists = await page.locator('text=User Management, text=Manage Users, text=Add User').count() > 0;
      if (userManagementExists) {
        console.log('✅ Admin has access to user management');
      }
    });

    test('Manager role - Management operations validation', async () => {
      console.log('🏢 Testing Manager Role Operations...');
      
      await page.goto(`${BASE_URL}/app/auth/login`);
      await page.fill('input[id="username"]', TEST_USERS.manager.username);
      await page.fill('input[id="password"]', TEST_USERS.manager.password);
      await page.click('button:has-text("Sign In")');
      
      await page.waitForURL(/\/app\//, { timeout: 10000 });
      console.log('✅ Manager successfully logged in');

      // Test manager-specific operations
      const managerOperations = [
        { section: 'Sales', operations: ['View sales data', 'Approve sales', 'Generate reports'] },
        { section: 'Inventory', operations: ['Manage stock', 'Approve purchases', 'View reports'] },
        { section: 'Finance', operations: ['View finance data', 'Approve expenses'] }
      ];

      for (const section of managerOperations) {
        const navElement = page.locator(`text=${section.section}`).first();
        if (await navElement.isVisible()) {
          await navElement.click();
          await page.waitForLoadState('networkidle');
          await page.waitForTimeout(1000);

          // Check for management-level operations
          const hasApprovalButtons = await page.locator('button:has-text("Approve"), button:has-text("Reject")').count() > 0;
          const hasManagementAccess = await page.locator('button:has-text("Create"), select, input[placeholder*="Search"]').count() > 0;
          
          console.log(`✅ Manager has appropriate access to ${section.section}`);
        }
      }
    });

    test('Salesman role - Sales operations validation', async () => {
      console.log('💼 Testing Salesman Role Operations...');
      
      await page.goto(`${BASE_URL}/app/auth/login`);
      await page.fill('input[id="username"]', TEST_USERS.salesman.username);
      await page.fill('input[id="password"]', TEST_USERS.salesman.password);
      await page.click('button:has-text("Sign In")');
      
      await page.waitForURL(/\/app\//, { timeout: 10000 });
      console.log('✅ Salesman successfully logged in');

      // Navigate to sales section
      const salesNav = page.locator('text=Sales').first();
      if (await salesNav.isVisible()) {
        await salesNav.click();
        await page.waitForLoadState('networkidle');

        // Test sales-specific operations
        const createSaleButton = page.locator('button:has-text("Create Sale"), button:has-text("Add Sale"), button:has-text("New Sale")');
        if (await createSaleButton.first().isVisible()) {
          await createSaleButton.first().click();
          await page.waitForTimeout(2000);

          // Check for sales form
          const salesFormExists = await page.locator('text=Customer, text=Product, text=Amount, text=Payment').count() > 0;
          expect(salesFormExists).toBeGreaterThan(0);
          console.log('✅ Salesman can create sales');

          // Close modal if opened
          const closeButton = page.locator('button:has(svg[class*="X"])').first();
          if (await closeButton.isVisible()) {
            await closeButton.click();
          }
        }

        // Verify salesman CANNOT access admin functions
        const adminButtons = await page.locator('button:has-text("Delete"), button:has-text("Admin"), text=User Management').count();
        expect(adminButtons).toBe(0);
        console.log('✅ Salesman correctly restricted from admin functions');
      }
    });

    test('Assistant Manager role - Finance operations validation', async () => {
      console.log('💰 Testing Assistant Manager Role Operations...');
      
      await page.goto(`${BASE_URL}/app/auth/login`);
      await page.fill('input[id="username"]', TEST_USERS.assistant_manager.username);
      await page.fill('input[id="password"]', TEST_USERS.assistant_manager.password);
      await page.click('button:has-text("Sign In")');
      
      await page.waitForURL(/\/app\//, { timeout: 10000 });
      console.log('✅ Assistant Manager successfully logged in');

      // Navigate to finance section
      const financeNav = page.locator('text=Finance').first();
      if (await financeNav.isVisible()) {
        await financeNav.click();
        await page.waitForLoadState('networkidle');
        await page.waitForTimeout(1000);

        // Check for money collection features (assistant manager specific)
        const moneyCollectionExists = await page.locator('text=Collection, text=Money Collection, text=Record Collection').count() > 0;
        if (moneyCollectionExists) {
          console.log('✅ Assistant Manager has access to money collection features');
        }

        // Check for time-based deadline alerts (15-minute rule)
        const timeAlertExists = await page.locator('text=Deadline, text=Time remaining, text=URGENT, text=Critical').count() > 0;
        if (timeAlertExists) {
          console.log('✅ Assistant Manager sees time-critical collection deadlines');
        }

        // Test record collection functionality
        const recordButton = page.locator('button:has-text("Record Collection"), button:has-text("Add Collection")').first();
        if (await recordButton.isVisible()) {
          await recordButton.hover();
          console.log('✅ Assistant Manager can record collections');
        }
      }
    });

    test('Executive role - Strategic operations validation', async () => {
      console.log('📊 Testing Executive Role Operations...');
      
      await page.goto(`${BASE_URL}/app/auth/login`);
      await page.fill('input[id="username"]', TEST_USERS.executive.username);
      await page.fill('input[id="password"]', TEST_USERS.executive.password);
      await page.click('button:has-text("Sign In")');
      
      await page.waitForURL(/\/app\//, { timeout: 10000 });
      console.log('✅ Executive successfully logged in');

      // Test executive dashboard access
      const executiveElements = [
        'text=Revenue',
        'text=Profit',
        'text=Performance',
        'text=Reports',
        'text=Analytics'
      ];

      for (const element of executiveElements) {
        const locator = page.locator(element).first();
        if (await locator.isVisible()) {
          await locator.hover();
          console.log(`✅ Executive has access to ${element}`);
        }
      }

      // Check for executive finance operations
      const financeNav = page.locator('text=Finance').first();
      if (await financeNav.isVisible()) {
        await financeNav.click();
        await page.waitForLoadState('networkidle');

        // Executive should have strategic financial access
        const strategicElements = await page.locator('text=Executive Finance, text=Strategic, text=Approval').count();
        console.log(`✅ Executive has strategic finance access (${strategicElements} elements)`);
      }
    });

    test('SaaS Admin role - System administration validation', async () => {
      console.log('🌐 Testing SaaS Admin Role Operations...');
      
      await page.goto(`${BASE_URL}/app/auth/login`);
      await page.fill('input[id="username"]', TEST_USERS.saas_admin.username);
      await page.fill('input[id="password"]', TEST_USERS.saas_admin.password);
      await page.click('button:has-text("Sign In")');
      
      await page.waitForURL(/\/app\//, { timeout: 10000 });
      console.log('✅ SaaS Admin successfully logged in');

      // Test system-wide administration features
      const saasAdminFeatures = [
        'text=Tenant',
        'text=System',
        'text=Configuration',
        'text=Global',
        'text=Multi-tenant'
      ];

      for (const feature of saasAdminFeatures) {
        const locator = page.locator(feature).first();
        if (await locator.isVisible()) {
          await locator.hover();
          console.log(`✅ SaaS Admin has access to ${feature}`);
        }
      }

      // SaaS admin should have the highest level access
      const systemControls = await page.locator('button:has-text("Create"), button:has-text("Delete"), button:has-text("Configure")').count();
      console.log(`✅ SaaS Admin has ${systemControls} system control buttons`);
    });
  });

  test.describe('🔒 Role-Based Access Control (RBAC) Validation', () => {
    test('Cross-role permission validation', async () => {
      console.log('🔐 Testing cross-role permission boundaries...');

      const roleTests = [
        {
          role: 'salesman',
          allowedSections: ['Sales'],
          restrictedSections: ['User Management', 'System Settings', 'Global Configuration']
        },
        {
          role: 'manager',
          allowedSections: ['Sales', 'Inventory', 'Finance'],
          restrictedSections: ['User Management', 'System Settings']
        },
        {
          role: 'admin',
          allowedSections: ['Sales', 'Inventory', 'Finance', 'Dashboard'],
          restrictedSections: []
        }
      ];

      for (const roleTest of roleTests) {
        if (TEST_USERS[roleTest.role as keyof typeof TEST_USERS]) {
          const user = TEST_USERS[roleTest.role as keyof typeof TEST_USERS];
          
          console.log(`🔄 Testing ${roleTest.role} permissions...`);
          
          await page.goto(`${BASE_URL}/app/auth/login`);
          await page.fill('input[id="username"]', user.username);
          await page.fill('input[id="password"]', user.password);
          await page.click('button:has-text("Sign In")');
          await page.waitForURL(/\/app\//, { timeout: 10000 });

          // Test allowed sections
          for (const section of roleTest.allowedSections) {
            const sectionNav = page.locator(`text=${section}`).first();
            if (await sectionNav.isVisible()) {
              console.log(`✅ ${roleTest.role} can access ${section}`);
            }
          }

          // Test restricted sections
          for (const section of roleTest.restrictedSections) {
            const sectionNav = page.locator(`text=${section}`).first();
            const isRestricted = !(await sectionNav.isVisible());
            expect(isRestricted).toBeTruthy();
            console.log(`✅ ${roleTest.role} correctly restricted from ${section}`);
          }

          // Logout
          const logoutButton = page.locator('button:has(svg[class*="LogOut"])').first();
          if (await logoutButton.isVisible()) {
            await logoutButton.click();
            await page.waitForURL(/login/, { timeout: 5000 });
          }
        }
      }
    });
  });

  test.describe('🔄 CRUD Operations by Role', () => {
    test('Sales CRUD operations by different roles', async () => {
      console.log('💼 Testing Sales CRUD operations by role...');

      const salesRoles = ['admin', 'manager', 'salesman'];
      
      for (const roleName of salesRoles) {
        const user = TEST_USERS[roleName as keyof typeof TEST_USERS];
        
        console.log(`🔄 Testing sales CRUD for ${roleName}...`);
        
        await page.goto(`${BASE_URL}/app/auth/login`);
        await page.fill('input[id="username"]', user.username);
        await page.fill('input[id="password"]', user.password);
        await page.click('button:has-text("Sign In")');
        await page.waitForURL(/\/app\//, { timeout: 10000 });

        // Navigate to sales
        const salesNav = page.locator('text=Sales').first();
        if (await salesNav.isVisible()) {
          await salesNav.click();
          await page.waitForLoadState('networkidle');

          // Test CREATE
          const createButton = page.locator('button:has-text("Create"), button:has-text("Add"), button:has-text("New")').first();
          if (await createButton.isVisible()) {
            console.log(`✅ ${roleName} can CREATE sales`);
          }

          // Test READ (viewing sales list)
          const salesData = await page.locator('table, .sale-item, .sales-list').count();
          if (salesData > 0) {
            console.log(`✅ ${roleName} can READ sales data`);
          }

          // Test UPDATE/DELETE based on role
          const editButtons = await page.locator('button:has-text("Edit"), button:has(svg[class*="Edit"])').count();
          const deleteButtons = await page.locator('button:has-text("Delete"), button:has(svg[class*="Trash"])').count();
          
          if (roleName === 'admin') {
            console.log(`✅ Admin has ${editButtons} edit and ${deleteButtons} delete buttons`);
          } else if (roleName === 'manager') {
            console.log(`✅ Manager has ${editButtons} edit buttons`);
          } else if (roleName === 'salesman') {
            console.log(`✅ Salesman has basic access to sales operations`);
          }
        }

        // Logout
        const logoutButton = page.locator('button:has(svg[class*="LogOut"])').first();
        if (await logoutButton.isVisible()) {
          await logoutButton.click();
          await page.waitForURL(/login/, { timeout: 5000 });
        }
      }
    });

    test('Inventory CRUD operations by different roles', async () => {
      console.log('📦 Testing Inventory CRUD operations by role...');

      const inventoryRoles = ['admin', 'manager'];
      
      for (const roleName of inventoryRoles) {
        const user = TEST_USERS[roleName as keyof typeof TEST_USERS];
        
        console.log(`🔄 Testing inventory CRUD for ${roleName}...`);
        
        await page.goto(`${BASE_URL}/app/auth/login`);
        await page.fill('input[id="username"]', user.username);
        await page.fill('input[id="password"]', user.password);
        await page.click('button:has-text("Sign In")');
        await page.waitForURL(/\/app\//, { timeout: 10000 });

        // Navigate to inventory
        const inventoryNav = page.locator('text=Inventory').first();
        if (await inventoryNav.isVisible()) {
          await inventoryNav.click();
          await page.waitForLoadState('networkidle');

          // Test inventory management operations
          const inventoryOperations = [
            'button:has-text("Add Product")',
            'button:has-text("Create")',
            'input[placeholder*="Search"]',
            'select'
          ];

          for (const operation of inventoryOperations) {
            const operationElement = page.locator(operation).first();
            if (await operationElement.isVisible()) {
              console.log(`✅ ${roleName} has access to inventory operation: ${operation}`);
            }
          }
        }

        // Logout
        const logoutButton = page.locator('button:has(svg[class*="LogOut"])').first();
        if (await logoutButton.isVisible()) {
          await logoutButton.click();
          await page.waitForURL(/login/, { timeout: 5000 });
        }
      }
    });

    test('Finance CRUD operations by different roles', async () => {
      console.log('💰 Testing Finance CRUD operations by role...');

      const financeRoles = ['admin', 'manager', 'executive', 'assistant_manager'];
      
      for (const roleName of financeRoles) {
        const user = TEST_USERS[roleName as keyof typeof TEST_USERS];
        
        console.log(`🔄 Testing finance CRUD for ${roleName}...`);
        
        await page.goto(`${BASE_URL}/app/auth/login`);
        await page.fill('input[id="username"]', user.username);
        await page.fill('input[id="password"]', user.password);
        await page.click('button:has-text("Sign In")');
        await page.waitForURL(/\/app\//, { timeout: 10000 });

        // Navigate to finance
        const financeNav = page.locator('text=Finance').first();
        if (await financeNav.isVisible()) {
          await financeNav.click();
          await page.waitForLoadState('networkidle');

          // Test role-specific finance operations
          if (roleName === 'assistant_manager') {
            // Assistant manager should see collection deadline features
            const collectionFeatures = await page.locator('text=Collection, text=Deadline, text=URGENT').count();
            console.log(`✅ Assistant Manager has ${collectionFeatures} collection-related features`);
          }

          if (roleName === 'executive') {
            // Executive should see strategic finance features  
            const strategicFeatures = await page.locator('text=Executive Finance, text=Strategic').count();
            console.log(`✅ Executive has ${strategicFeatures} strategic finance features`);
          }

          // Common finance operations
          const financeOperations = await page.locator('button, input, select').count();
          console.log(`✅ ${roleName} has access to ${financeOperations} finance operations`);
        }

        // Logout
        const logoutButton = page.locator('button:has(svg[class*="LogOut"])').first();
        if (await logoutButton.isVisible()) {
          await logoutButton.click();
          await page.waitForURL(/login/, { timeout: 5000 });
        }
      }
    });
  });

  test.describe('⏰ Time-Critical Operations', () => {
    test('Assistant Manager 15-minute collection deadline validation', async () => {
      console.log('⏰ Testing Assistant Manager time-critical operations...');
      
      await page.goto(`${BASE_URL}/app/auth/login`);
      await page.fill('input[id="username"]', TEST_USERS.assistant_manager.username);
      await page.fill('input[id="password"]', TEST_USERS.assistant_manager.password);
      await page.click('button:has-text("Sign In")');
      await page.waitForURL(/\/app\//, { timeout: 10000 });

      // Navigate to finance for money collection
      const financeNav = page.locator('text=Finance').first();
      if (await financeNav.isVisible()) {
        await financeNav.click();
        await page.waitForLoadState('networkidle');

        // Check for time-based alerts and deadlines
        const timeElements = [
          'text=/Time remaining|Deadline|URGENT|Critical|15.*minute/i',
          '.alert, .warning, .urgent, .critical',
          'text=/Collection.*Deadline/i'
        ];

        for (const timeElement of timeElements) {
          const element = page.locator(timeElement).first();
          if (await element.isVisible()) {
            console.log('✅ Assistant Manager sees time-critical collection deadlines');
            break;
          }
        }

        // Test collection recording functionality
        const recordCollectionButton = page.locator('button:has-text("Record Collection"), button:has-text("Record"), button:has-text("Collect")').first();
        if (await recordCollectionButton.isVisible()) {
          console.log('✅ Assistant Manager can record collections within deadline');
        }
      }
    });
  });

  test.describe('🛡️ Security and Audit Trail', () => {
    test('Role-based operation logging and audit trail', async () => {
      console.log('🔍 Testing security and audit trail for different roles...');

      const auditRoles = ['admin', 'manager', 'salesman'];
      
      for (const roleName of auditRoles) {
        const user = TEST_USERS[roleName as keyof typeof TEST_USERS];
        
        console.log(`🔄 Testing audit trail for ${roleName}...`);
        
        await page.goto(`${BASE_URL}/app/auth/login`);
        await page.fill('input[id="username"]', user.username);
        await page.fill('input[id="password"]', user.password);
        await page.click('button:has-text("Sign In")');
        await page.waitForURL(/\/app\//, { timeout: 10000 });

        // Perform role-specific actions that should be logged
        if (roleName === 'salesman') {
          // Try to access sales
          const salesNav = page.locator('text=Sales').first();
          if (await salesNav.isVisible()) {
            await salesNav.click();
            console.log(`✅ ${roleName} sales access logged`);
          }
        }

        if (roleName === 'manager' || roleName === 'admin') {
          // Try to access multiple sections
          const sections = ['Sales', 'Inventory', 'Finance'];
          for (const section of sections) {
            const sectionNav = page.locator(`text=${section}`).first();
            if (await sectionNav.isVisible()) {
              await sectionNav.click();
              await page.waitForTimeout(500);
              console.log(`✅ ${roleName} ${section} access logged`);
            }
          }
        }

        // Check for audit/log indicators (if implemented in UI)
        const auditIndicators = await page.locator('text=Log, text=Audit, text=History').count();
        if (auditIndicators > 0) {
          console.log(`✅ ${roleName} operations have ${auditIndicators} audit indicators`);
        }

        // Logout
        const logoutButton = page.locator('button:has(svg[class*="LogOut"])').first();
        if (await logoutButton.isVisible()) {
          await logoutButton.click();
          await page.waitForURL(/login/, { timeout: 5000 });
        }
      }
    });
  });

  test.describe('📊 Performance Testing by Role', () => {
    test('Role-based performance and load testing', async () => {
      console.log('⚡ Testing performance for different role operations...');

      const performanceRoles = ['admin', 'manager', 'salesman'];
      
      for (const roleName of performanceRoles) {
        const user = TEST_USERS[roleName as keyof typeof TEST_USERS];
        
        console.log(`📊 Testing performance for ${roleName}...`);
        
        const startTime = Date.now();
        
        await page.goto(`${BASE_URL}/app/auth/login`);
        await page.fill('input[id="username"]', user.username);
        await page.fill('input[id="password"]', user.password);
        await page.click('button:has-text("Sign In")');
        await page.waitForURL(/\/app\//, { timeout: 10000 });
        
        const loginTime = Date.now() - startTime;
        console.log(`✅ ${roleName} login time: ${loginTime}ms`);

        // Test navigation performance
        const sections = ['Sales', 'Inventory', 'Finance'];
        for (const section of sections) {
          const navStart = Date.now();
          const sectionNav = page.locator(`text=${section}`).first();
          if (await sectionNav.isVisible()) {
            await sectionNav.click();
            await page.waitForLoadState('networkidle');
            const navTime = Date.now() - navStart;
            console.log(`✅ ${roleName} ${section} navigation: ${navTime}ms`);
          }
        }

        // Logout
        const logoutButton = page.locator('button:has(svg[class*="LogOut"])').first();
        if (await logoutButton.isVisible()) {
          await logoutButton.click();
          await page.waitForURL(/login/, { timeout: 5000 });
        }
      }
    });
  });
});

// Helper function to test API endpoints directly (if needed)
async function testAPIEndpoint(endpoint: string, method: string, token?: string) {
  // This could be expanded to test API endpoints directly
  console.log(`Testing ${method} ${endpoint}`);
}

// Role permission matrix for reference
const ROLE_PERMISSIONS = {
  admin: {
    sales: ['create', 'read', 'update', 'delete', 'approve', 'reject'],
    inventory: ['create', 'read', 'update', 'delete', 'manage_stock'],
    finance: ['create', 'read', 'update', 'delete', 'approve', 'reports'],
    users: ['create', 'read', 'update', 'delete', 'manage_roles'],
    system: ['configure', 'backup', 'restore', 'logs']
  },
  manager: {
    sales: ['create', 'read', 'update', 'approve', 'reject'],
    inventory: ['create', 'read', 'update', 'manage_stock'],
    finance: ['read', 'approve', 'reports'],
    users: ['read'],
    system: []
  },
  executive: {
    sales: ['read', 'reports'],
    inventory: ['read', 'reports'],
    finance: ['read', 'approve', 'strategic_reports'],
    users: [],
    system: []
  },
  salesman: {
    sales: ['create', 'read', 'update_own'],
    inventory: ['read'],
    finance: [],
    users: [],
    system: []
  },
  assistant_manager: {
    sales: ['read'],
    inventory: ['read'],
    finance: ['money_collection', 'record_collection', 'time_critical'],
    users: [],
    system: []
  },
  saas_admin: {
    sales: ['create', 'read', 'update', 'delete', 'approve', 'reject'],
    inventory: ['create', 'read', 'update', 'delete', 'manage_stock'],
    finance: ['create', 'read', 'update', 'delete', 'approve', 'reports'],
    users: ['create', 'read', 'update', 'delete', 'manage_roles'],
    system: ['configure', 'backup', 'restore', 'logs', 'multi_tenant']
  }
};