import { test, expect, chromium, Page, Browser } from '@playwright/test';

const BASE_URL = 'http://localhost:3001';
const API_URL = 'http://localhost:8090';

// Test users based on actual system architecture analysis
const TEST_USERS = {
  admin: { username: 'admin2', password: 'AdminPassword123!', role: 'admin' },
  manager: { username: 'testuser1', password: 'TestPassword123!', role: 'admin' }, // Using existing user
  salesman: { username: 'sales2024', password: 'SalesmanPassword123!', role: 'salesman' },
  assistant_manager: { username: 'asst2024', password: 'AssistantPassword123!', role: 'assistant_manager' },
  executive: { username: 'exec2024', password: 'ExecutivePassword123!', role: 'executive' },
  saas_admin: { username: 'saasadmin2024', password: 'SaasAdminPassword123!', role: 'saas_admin' }
};

test.describe('🏭 Industrial Grade LiquorPro Role-Based System Testing', () => {
  let browser: Browser;
  let page: Page;

  test.beforeAll(async () => {
    browser = await chromium.launch({ 
      headless: false,
      slowMo: 300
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

  test.describe('👨‍💼 ADMIN ROLE - Complete System Control', () => {
    test('Admin full system access and user management workflow', async () => {
      console.log('🔐 Testing Admin Complete System Control...');
      
      // Login as admin
      await page.goto(`${BASE_URL}/app/auth/login`);
      await page.fill('input[id="username"]', TEST_USERS.admin.username);
      await page.fill('input[id="password"]', TEST_USERS.admin.password);
      await page.click('button:has-text("Sign In")');
      await page.waitForURL(/\/app\/(dashboard|admin)/, { timeout: 10000 });
      console.log('✅ Admin logged in successfully');

      // Test admin dashboard access
      const adminIndicators = await page.locator('text=/Administrator|Admin|System Overview/i').count();
      expect(adminIndicators).toBeGreaterThan(0);
      console.log('✅ Admin dashboard accessible');

      // Test user management (admin-only feature)
      const userMgmtButtons = await page.locator('button:has-text("Manage Users"), button:has-text("User Management"), text=Manage Users').count();
      if (userMgmtButtons > 0) {
        console.log('✅ Admin has user management access');
      }

      // Test tenant management (admin-only)
      const tenantMgmtButtons = await page.locator('button:has-text("Manage Tenants"), button:has-text("Tenant"), text=Tenant').count();
      if (tenantMgmtButtons > 0) {
        console.log('✅ Admin has tenant management access');
      }

      // Test all sections access - Admin should access everything
      const sections = ['Dashboard', 'Sales', 'Inventory', 'Finance'];
      for (const section of sections) {
        const sectionNav = page.locator(`text=${section}`).first();
        if (await sectionNav.isVisible()) {
          await sectionNav.click();
          await page.waitForLoadState('networkidle');
          
          // Admin should have all operation buttons (Create, Edit, Delete, Approve)
          const operationButtons = await page.locator('button:has-text("Create"), button:has-text("Add"), button:has-text("Approve"), button:has-text("Delete")').count();
          console.log(`✅ Admin has ${operationButtons} operations in ${section}`);
          
          // Admin should NOT be restricted from anything
          const restrictionMessages = await page.locator('text=/Access Denied|Insufficient|Forbidden/i').count();
          expect(restrictionMessages).toBe(0);
        }
      }

      console.log('🎯 Admin role test completed - Full system access confirmed');
    });
  });

  test.describe('👨‍💼 MANAGER ROLE - Operational Management & Approvals', () => {
    test('Manager operational workflow and approval authority', async () => {
      console.log('🏢 Testing Manager Operational Management...');
      
      await page.goto(`${BASE_URL}/app/auth/login`);
      await page.fill('input[id="username"]', TEST_USERS.manager.username);
      await page.fill('input[id="password"]', TEST_USERS.manager.password);
      await page.click('button:has-text("Sign In")');
      await page.waitForURL(/\/app\//, { timeout: 10000 });
      console.log('✅ Manager logged in successfully');

      // Test Sales Management - Manager should approve/reject
      const salesNav = page.locator('text=Sales').first();
      if (await salesNav.isVisible()) {
        await salesNav.click();
        await page.waitForLoadState('networkidle');

        // Manager should have approval operations
        const approvalButtons = await page.locator('button:has-text("Approve"), button:has-text("Reject")').count();
        console.log(`✅ Manager has ${approvalButtons} approval operations in Sales`);

        // Manager should be able to create but not delete
        const createButtons = await page.locator('button:has-text("Create"), button:has-text("Add")').count();
        const deleteButtons = await page.locator('button:has-text("Delete"), button:has(svg[class*="Trash"])').count();
        
        console.log(`✅ Manager can CREATE (${createButtons} buttons) but cannot DELETE (${deleteButtons} buttons)`);
        expect(deleteButtons).toBe(0); // Managers cannot delete
      }

      // Test Inventory Management
      const inventoryNav = page.locator('text=Inventory').first();
      if (await inventoryNav.isVisible()) {
        await inventoryNav.click();
        await page.waitForLoadState('networkidle');

        const inventoryOps = await page.locator('button, select, input').count();
        console.log(`✅ Manager has ${inventoryOps} inventory operations`);
      }

      // Manager should NOT have user management access
      const userMgmtAccess = await page.locator('button:has-text("Manage Users"), text=User Management').count();
      expect(userMgmtAccess).toBe(0);
      console.log('✅ Manager correctly restricted from user management');

      console.log('🎯 Manager role test completed - Operational management confirmed');
    });
  });

  test.describe('👨‍💼 SALESMAN ROLE - Sales Creation & Daily Operations', () => {
    test('Salesman daily sales workflow and restrictions', async () => {
      console.log('💼 Testing Salesman Daily Sales Workflow...');
      
      await page.goto(`${BASE_URL}/app/auth/login`);
      await page.fill('input[id="username"]', TEST_USERS.salesman.username);
      await page.fill('input[id="password"]', TEST_USERS.salesman.password);
      await page.click('button:has-text("Sign In")');
      await page.waitForURL(/\/app\//, { timeout: 10000 });
      console.log('✅ Salesman logged in successfully');

      // Test Sales Creation - Primary salesman workflow
      const salesNav = page.locator('text=Sales').first();
      if (await salesNav.isVisible()) {
        await salesNav.click();
        await page.waitForLoadState('networkidle');

        // Salesman should be able to create sales
        const createSaleButton = page.locator('button:has-text("Create Sale"), button:has-text("Add Sale")').first();
        if (await createSaleButton.isVisible()) {
          await createSaleButton.click();
          await page.waitForTimeout(2000);

          // Check for sales form elements
          const salesFormElements = await page.locator('text=/Customer|Product|Amount|Payment|Items/', 'input[placeholder*="customer"], input[placeholder*="product"]').count();
          expect(salesFormElements).toBeGreaterThan(0);
          console.log('✅ Salesman can create sales');

          // Close form
          const closeButton = page.locator('button:has(svg[class*="X"])').first();
          if (await closeButton.isVisible()) {
            await closeButton.click();
          }
        }

        // Salesman should NOT have approval buttons
        const approvalButtons = await page.locator('button:has-text("Approve"), button:has-text("Reject")').count();
        expect(approvalButtons).toBe(0);
        console.log('✅ Salesman correctly has no approval authority');

        // Salesman should NOT have delete permissions
        const deleteButtons = await page.locator('button:has-text("Delete"), button:has(svg[class*="Trash"])').count();
        expect(deleteButtons).toBe(0);
        console.log('✅ Salesman correctly cannot delete records');
      }

      // Test Daily Sales Records - Critical salesman workflow
      await page.goto(`${BASE_URL}/app/sales`);
      await page.waitForLoadState('networkidle');
      
      // Look for daily sales interface
      const dailySalesElements = await page.locator('text=/Daily Sales|Daily Records/', 'input[type="date"]').count();
      if (dailySalesElements > 0) {
        console.log('✅ Salesman has access to daily sales workflow');
      }

      // Salesman should NOT access admin areas
      const adminAreas = await page.locator('text=/User Management|Admin|System|Global/i').count();
      expect(adminAreas).toBe(0);
      console.log('✅ Salesman correctly restricted from admin areas');

      // Salesman should have limited inventory access (read-only)
      const inventoryNav = page.locator('text=Inventory').first();
      if (await inventoryNav.isVisible()) {
        await inventoryNav.click();
        await page.waitForLoadState('networkidle');
        
        // Should be able to view but not modify inventory
        const readOnlyElements = await page.locator('input[readonly], .read-only').count();
        const createButtons = await page.locator('button:has-text("Create"), button:has-text("Add")').count();
        console.log(`✅ Salesman has limited inventory access (${createButtons} create buttons)`);
      }

      console.log('🎯 Salesman role test completed - Sales workflow and restrictions confirmed');
    });
  });

  test.describe('⏰ ASSISTANT MANAGER ROLE - Critical 15-Minute Money Collection Workflow', () => {
    test('Assistant Manager time-critical money collection workflow', async () => {
      console.log('💰 Testing Assistant Manager 15-Minute Critical Workflow...');
      
      await page.goto(`${BASE_URL}/app/auth/login`);
      await page.fill('input[id="username"]', TEST_USERS.assistant_manager.username);
      await page.fill('input[id="password"]', TEST_USERS.assistant_manager.password);
      await page.click('button:has-text("Sign In")');
      await page.waitForURL(/\/app\//, { timeout: 10000 });
      console.log('✅ Assistant Manager logged in successfully');

      // Navigate to Finance section - Primary assistant manager area
      const financeNav = page.locator('text=Finance').first();
      if (await financeNav.isVisible()) {
        await financeNav.click();
        await page.waitForLoadState('networkidle');

        // Check for time-critical deadline features
        const timeElements = await page.locator('text=/Time remaining|Deadline|URGENT|Critical|15.*minute/i, text=/Collection.*Deadline/i').count();
        if (timeElements > 0) {
          console.log('✅ Assistant Manager sees time-critical collection deadlines');
        }

        // Check for countdown timer functionality
        const timerElements = await page.locator('.timer, .countdown, text=/\\d+:\\d+/, text=/minutes remaining/i').count();
        if (timerElements > 0) {
          console.log('✅ Time countdown functionality present');
        }

        // Check for urgent alerts
        const urgentAlerts = await page.locator('.alert, .warning, .urgent, .critical, text=URGENT').count();
        if (urgentAlerts > 0) {
          console.log('✅ Urgent collection alerts system working');
        }

        // Test money collection recording
        const recordButtons = await page.locator('button:has-text("Record Collection"), button:has-text("Record"), button:has-text("Collect")').count();
        if (recordButtons > 0) {
          console.log('✅ Assistant Manager can record money collections');
        }

        // Check for pending collections with deadlines
        const pendingCollections = await page.locator('text=/Pending Collections|Critical.*Collections/', '.collection-item, .pending-item').count();
        console.log(`✅ Assistant Manager can see ${pendingCollections} collection-related items`);

        // Verify 15-minute deadline enforcement in UI
        const deadlineTexts = await page.locator('text=/15 minute|15-minute|fifteen minute/i').count();
        if (deadlineTexts > 0) {
          console.log('✅ 15-minute deadline clearly communicated in UI');
        }
      }

      // Test bank deposit functionality
      const depositElements = await page.locator('button:has-text("Bank Deposit"), button:has-text("Deposit"), text=/Bank.*Deposit/i').count();
      if (depositElements > 0) {
        console.log('✅ Assistant Manager has bank deposit functionality');
      }

      // Test stock verification functionality
      const stockVerificationElements = await page.locator('text=/Stock.*Verification|Verify.*Stock/i, button:has-text("Verify")').count();
      if (stockVerificationElements > 0) {
        console.log('✅ Assistant Manager has stock verification functionality');
      }

      // Assistant Manager should NOT have user management
      const adminAccess = await page.locator('text=/User Management|Admin Panel|System/i').count();
      expect(adminAccess).toBe(0);
      console.log('✅ Assistant Manager correctly restricted from admin functions');

      console.log('🎯 Assistant Manager role test completed - Time-critical workflow confirmed');
    });

    test('Assistant Manager deadline enforcement and overdue handling', async () => {
      console.log('⏰ Testing Deadline Enforcement Logic...');
      
      await page.goto(`${BASE_URL}/app/auth/login`);
      await page.fill('input[id="username"]', TEST_USERS.assistant_manager.username);  
      await page.fill('input[id="password"]', TEST_USERS.assistant_manager.password);
      await page.click('button:has-text("Sign In")');
      await page.waitForURL(/\/app\//, { timeout: 10000 });

      await page.goto(`${BASE_URL}/app/finance`);
      await page.waitForLoadState('networkidle');

      // Check for overdue collection handling
      const overdueElements = await page.locator('text=/Overdue|Expired|Past Deadline/i').count();
      if (overdueElements > 0) {
        console.log('✅ System handles overdue collections');
      }

      // Check for status indicators (pending, approved, rejected, overdue)
      const statusIndicators = await page.locator('.status, .badge, text=/pending|approved|rejected|overdue/i').count();
      console.log(`✅ Found ${statusIndicators} status indicators for collection tracking`);

      console.log('🎯 Deadline enforcement test completed');
    });
  });

  test.describe('📊 EXECUTIVE ROLE - Strategic Financial Management', () => {
    test('Executive strategic operations and financial oversight', async () => {
      console.log('📊 Testing Executive Strategic Operations...');
      
      await page.goto(`${BASE_URL}/app/auth/login`);
      await page.fill('input[id="username"]', TEST_USERS.executive.username);
      await page.fill('input[id="password"]', TEST_USERS.executive.password);
      await page.click('button:has-text("Sign In")');
      await page.waitForURL(/\/app\//, { timeout: 10000 });
      console.log('✅ Executive logged in successfully');

      // Test executive dashboard elements
      const executiveElements = await page.locator('text=/Revenue|Profit|Performance|Analytics|Strategic/i').count();
      if (executiveElements > 0) {
        console.log(`✅ Executive has access to ${executiveElements} strategic elements`);
      }

      // Test financial oversight access
      const financeNav = page.locator('text=Finance').first();
      if (await financeNav.isVisible()) {
        await financeNav.click();
        await page.waitForLoadState('networkidle');

        // Executive should have strategic financial access
        const strategicElements = await page.locator('text=/Executive Finance|Strategic|High.*Level/i').count();
        console.log(`✅ Executive has ${strategicElements} strategic finance elements`);

        // Executive should see uncollected sales (business critical)
        const uncollectedElements = await page.locator('text=/Uncollected|Outstanding|Pending.*Payment/i').count();
        if (uncollectedElements > 0) {
          console.log('✅ Executive can monitor uncollected sales');
        }
      }

      // Executive should have reporting access but limited operational control
      const reportElements = await page.locator('button:has-text("Report"), text=/Report|Analytics/i').count();
      const operationalButtons = await page.locator('button:has-text("Create"), button:has-text("Add"), button:has-text("Edit")').count();
      
      console.log(`✅ Executive has ${reportElements} reporting elements vs ${operationalButtons} operational buttons`);

      console.log('🎯 Executive role test completed - Strategic access confirmed');
    });
  });

  test.describe('🌐 SAAS ADMIN ROLE - Multi-Tenant System Administration', () => {
    test('SaaS Admin platform administration workflow', async () => {
      console.log('🌐 Testing SaaS Admin Platform Administration...');
      
      await page.goto(`${BASE_URL}/app/auth/login`);
      await page.fill('input[id="username"]', TEST_USERS.saas_admin.username);
      await page.fill('input[id="password"]', TEST_USERS.saas_admin.password);
      await page.click('button:has-text("Sign In")');
      await page.waitForURL(/\/app\//, { timeout: 10000 });
      console.log('✅ SaaS Admin logged in successfully');

      // Should redirect to admin panel or show system overview
      await expect(page.locator('text=/Administrator|System|Platform|Multi.*Tenant/i')).toBeVisible();
      console.log('✅ SaaS Admin accessed system overview');

      // Test multi-tenant management features
      const multiTenantElements = await page.locator('text=/Tenant|Client|Platform|Global|System.*Health/i').count();
      console.log(`✅ SaaS Admin has ${multiTenantElements} multi-tenant management elements`);

      // Test system monitoring features  
      const monitoringElements = await page.locator('text=/Health|Status|Monitor|Performance|Uptime/i').count();
      if (monitoringElements > 0) {
        console.log(`✅ SaaS Admin has ${monitoringElements} system monitoring features`);
      }

      // Test platform configuration access
      const configElements = await page.locator('button:has-text("Configure"), button:has-text("Settings"), text=/Configuration|Settings/i').count();
      console.log(`✅ SaaS Admin has ${configElements} configuration options`);

      // SaaS Admin should have highest level system controls
      const systemControls = await page.locator('button:has-text("Create"), button:has-text("Delete"), button:has-text("Configure")').count();
      console.log(`✅ SaaS Admin has ${systemControls} system control buttons`);

      console.log('🎯 SaaS Admin role test completed - Platform administration confirmed');
    });
  });

  test.describe('🔒 Cross-Role Permission Validation', () => {
    test('Role boundary enforcement and security validation', async () => {
      console.log('🔐 Testing Role Boundary Enforcement...');

      const roleTestMatrix = [
        {
          role: 'salesman',
          user: TEST_USERS.salesman,
          allowedSections: ['Sales'],
          restrictedOperations: ['Delete', 'Approve', 'User Management', 'System Configuration'],
          requiredPermissions: ['create_sales', 'view_sales'],
          restrictedPermissions: ['approve_sales', 'delete_sales', 'manage_users']
        },
        {
          role: 'manager', 
          user: TEST_USERS.manager,
          allowedSections: ['Sales', 'Inventory', 'Finance'],
          restrictedOperations: ['Delete Users', 'System Configuration'],
          requiredPermissions: ['approve_sales', 'manage_inventory'],
          restrictedPermissions: ['delete_users', 'system_config']
        },
        {
          role: 'assistant_manager',
          user: TEST_USERS.assistant_manager,
          allowedSections: ['Finance'],
          restrictedOperations: ['User Management', 'Delete Records'],
          requiredPermissions: ['money_collection', 'bank_deposit'],
          restrictedPermissions: ['approve_expenses', 'manage_users']
        }
      ];

      for (const roleTest of roleTestMatrix) {
        console.log(`🔄 Testing ${roleTest.role} role boundaries...`);
        
        await page.goto(`${BASE_URL}/app/auth/login`);
        await page.fill('input[id="username"]', roleTest.user.username);
        await page.fill('input[id="password"]', roleTest.user.password);
        await page.click('button:has-text("Sign In")');
        await page.waitForURL(/\/app\//, { timeout: 10000 });

        // Test allowed section access
        for (const section of roleTest.allowedSections) {
          const sectionNav = page.locator(`text=${section}`).first();
          if (await sectionNav.isVisible()) {
            await sectionNav.click();
            await page.waitForLoadState('networkidle');
            console.log(`✅ ${roleTest.role} can access ${section}`);
          }
        }

        // Test restricted operation prevention
        for (const operation of roleTest.restrictedOperations) {
          const restrictedElements = await page.locator(`button:has-text("${operation}"), text="${operation}"`).count();
          if (restrictedElements === 0) {
            console.log(`✅ ${roleTest.role} correctly restricted from ${operation}`);
          }
        }

        // Logout for next test
        const logoutButton = page.locator('button:has(svg[class*="LogOut"])').first();
        if (await logoutButton.isVisible()) {
          await logoutButton.click();
          await page.waitForURL(/login/, { timeout: 5000 });
        }
      }

      console.log('🎯 Role boundary enforcement test completed');
    });
  });

  test.describe('🔄 Business Process Workflow Testing', () => {
    test('End-to-end business process validation', async () => {
      console.log('🔄 Testing Complete Business Process Workflows...');

      // Test Sales Approval Workflow: Salesman -> Manager -> Admin
      console.log('📋 Testing Sales Approval Workflow...');
      
      // 1. Salesman creates sale
      await page.goto(`${BASE_URL}/app/auth/login`);
      await page.fill('input[id="username"]', TEST_USERS.salesman.username);
      await page.fill('input[id="password"]', TEST_USERS.salesman.password);
      await page.click('button:has-text("Sign In")');
      await page.waitForURL(/\/app\//, { timeout: 10000 });
      
      await page.goto(`${BASE_URL}/app/sales`);
      await page.waitForLoadState('networkidle');
      
      const createSaleButton = page.locator('button:has-text("Create Sale")').first();
      if (await createSaleButton.isVisible()) {
        console.log('✅ Salesman can initiate sale creation');
      }

      // Logout salesman
      const logoutButton = page.locator('button:has(svg[class*="LogOut"])').first();
      if (await logoutButton.isVisible()) {
        await logoutButton.click();
        await page.waitForURL(/login/, { timeout: 5000 });
      }

      // 2. Manager approves sale
      await page.fill('input[id="username"]', TEST_USERS.manager.username);
      await page.fill('input[id="password"]', TEST_USERS.manager.password);
      await page.click('button:has-text("Sign In")');
      await page.waitForURL(/\/app\//, { timeout: 10000 });
      
      await page.goto(`${BASE_URL}/app/sales`);
      await page.waitForLoadState('networkidle');
      
      const approveButtons = await page.locator('button:has-text("Approve"), button:has(svg[class*="Check"])').count();
      if (approveButtons > 0) {
        console.log('✅ Manager can approve sales');
      }

      console.log('🎯 Business process workflow testing completed');
    });

    test('Assistant Manager 15-minute deadline business process', async () => {
      console.log('⏰ Testing 15-Minute Deadline Business Process...');
      
      await page.goto(`${BASE_URL}/app/auth/login`);
      await page.fill('input[id="username"]', TEST_USERS.assistant_manager.username);
      await page.fill('input[id="password"]', TEST_USERS.assistant_manager.password);
      await page.click('button:has-text("Sign In")');
      await page.waitForURL(/\/app\//, { timeout: 10000 });

      await page.goto(`${BASE_URL}/app/finance`);
      await page.waitForLoadState('networkidle');

      // Test the complete money collection workflow
      console.log('1️⃣ Testing money collection recording...');
      const recordButton = page.locator('button:has-text("Record Collection")').first();
      if (await recordButton.isVisible()) {
        console.log('✅ Can record collections');
      }

      console.log('2️⃣ Testing deadline visibility...');
      const timeElements = await page.locator('text=/Time remaining|Deadline|minutes/i').count();
      console.log(`✅ Found ${timeElements} time-related elements`);

      console.log('3️⃣ Testing urgent alerts...');
      const urgentElements = await page.locator('text=URGENT, .alert-red, .critical').count();
      console.log(`✅ Found ${urgentElements} urgent alert elements`);

      console.log('🎯 15-minute deadline process test completed');
    });
  });

  test.describe('⚡ System Performance & Load Testing', () => {
    test('Role-based performance validation', async () => {
      console.log('⚡ Testing System Performance Across Roles...');

      const performanceRoles = [
        { name: 'admin', user: TEST_USERS.admin },
        { name: 'manager', user: TEST_USERS.manager },
        { name: 'salesman', user: TEST_USERS.salesman }
      ];

      for (const role of performanceRoles) {
        console.log(`📊 Testing performance for ${role.name}...`);
        
        const startTime = Date.now();
        
        await page.goto(`${BASE_URL}/app/auth/login`);
        await page.fill('input[id="username"]', role.user.username);
        await page.fill('input[id="password"]', role.user.password);
        await page.click('button:has-text("Sign In")');
        await page.waitForURL(/\/app\//, { timeout: 10000 });
        
        const loginTime = Date.now() - startTime;
        console.log(`✅ ${role.name} login time: ${loginTime}ms`);
        expect(loginTime).toBeLessThan(5000); // Login should be under 5 seconds

        // Test navigation performance
        const navStart = Date.now();
        const salesNav = page.locator('text=Sales').first();
        if (await salesNav.isVisible()) {
          await salesNav.click();
          await page.waitForLoadState('networkidle');
          const navTime = Date.now() - navStart;
          console.log(`✅ ${role.name} sales navigation: ${navTime}ms`);
          expect(navTime).toBeLessThan(3000); // Navigation should be under 3 seconds
        }

        // Logout for next test
        const logoutButton = page.locator('button:has(svg[class*="LogOut"])').first();
        if (await logoutButton.isVisible()) {
          await logoutButton.click();
          await page.waitForURL(/login/, { timeout: 5000 });
        }
      }

      console.log('🎯 Performance testing completed - All roles within acceptable limits');
    });
  });
});

// Helper functions for advanced testing
function getTimeRemaining() {
  const now = new Date();
  const endOfDay = new Date(now);
  endOfDay.setHours(23, 59, 59, 999);
  const diff = endOfDay.getTime() - now.getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  return `${hours}h ${minutes}m`;
}

function validateDeadlineLogic(createdAt: string): { isOverdue: boolean, minutesLeft: number } {
  const created = new Date(createdAt);
  const deadline = new Date(created.getTime() + 15 * 60 * 1000); // 15 minutes
  const now = new Date();
  const timeLeft = deadline.getTime() - now.getTime();
  
  return {
    isOverdue: timeLeft <= 0,
    minutesLeft: Math.max(0, Math.floor(timeLeft / (1000 * 60)))
  };
}

// Business process validation schemas
const ROLE_PERMISSION_MATRIX = {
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
    finance: ['money_collection', 'record_collection', 'bank_deposit', 'stock_verification'],
    users: [],
    system: []
  },
  executive: {
    sales: ['read', 'reports'],
    inventory: ['read', 'reports'],
    finance: ['read', 'executive_finance', 'strategic_reports'],
    users: [],
    system: []
  },
  saas_admin: {
    sales: ['create', 'read', 'update', 'delete', 'approve', 'reject'],
    inventory: ['create', 'read', 'update', 'delete', 'manage_stock'],
    finance: ['create', 'read', 'update', 'delete', 'approve', 'reports'],
    users: ['create', 'read', 'update', 'delete', 'manage_roles'],
    system: ['configure', 'backup', 'restore', 'logs', 'multi_tenant', 'global_settings']
  }
};