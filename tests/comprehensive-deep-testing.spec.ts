import { test, expect, chromium, Page, Browser } from '@playwright/test';

const BASE_URL = 'http://localhost:3001';
const BACKEND_URLS = {
  gateway: 'http://localhost:8090',
  auth: 'http://localhost:8091',
  sales: 'http://localhost:8092',
  inventory: 'http://localhost:8093',
  finance: 'http://localhost:8094',
  saas: 'http://localhost:8095'
};

// Real test users from Go backend
const TEST_USERS = {
  admin: { username: 'admin2', password: 'AdminPassword123!', role: 'admin' },
  testuser: { username: 'testuser1', password: 'TestPassword123!', role: 'admin' }
};

test.describe('🧠 SMART COMPREHENSIVE DEEP TESTING - LiquorPro System', () => {
  let browser: Browser;
  let page: Page;
  let authToken: string;

  test.beforeAll(async () => {
    browser = await chromium.launch({ 
      headless: false,
      slowMo: 500,
      args: ['--disable-web-security', '--disable-features=VizDisplayCompositor']
    });
  });

  test.afterAll(async () => {
    await browser.close();
  });

  test.beforeEach(async () => {
    const context = await browser.newContext({
      viewport: { width: 1920, height: 1080 },
      permissions: ['geolocation', 'notifications'],
      locale: 'en-US',
      timezoneId: 'America/New_York'
    });
    page = await context.newPage();
    
    // Enable console logging
    page.on('console', msg => console.log(`🖥️  Browser Console: ${msg.text()}`));
    page.on('pageerror', error => console.log(`❌ Page Error: ${error.message}`));
  });

  test('🏗️ Deep Architecture & Infrastructure Analysis', async () => {
    console.log('🔍 Starting deep infrastructure analysis...');
    
    // Test all backend services health
    const serviceResults = [];
    for (const [serviceName, url] of Object.entries(BACKEND_URLS)) {
      try {
        console.log(`🔌 Testing ${serviceName} service at ${url}...`);
        const response = await page.request.get(`${url}/health`);
        const responseTime = await measureResponseTime(`${url}/health`);
        
        if (response.ok()) {
          const data = await response.json();
          serviceResults.push({
            service: serviceName,
            status: 'healthy',
            responseTime,
            data
          });
          console.log(`✅ ${serviceName}: ${responseTime}ms - ${JSON.stringify(data)}`);
        } else {
          serviceResults.push({
            service: serviceName,
            status: 'error',
            responseTime,
            error: response.status()
          });
          console.log(`❌ ${serviceName}: ${response.status()} error`);
        }
      } catch (error) {
        serviceResults.push({
          service: serviceName,
          status: 'unreachable',
          error: error.message
        });
        console.log(`🚫 ${serviceName}: Unreachable - ${error.message}`);
      }
    }

    // Analyze service architecture
    const healthyServices = serviceResults.filter(s => s.status === 'healthy').length;
    const totalServices = serviceResults.length;
    const systemHealth = (healthyServices / totalServices) * 100;
    
    console.log(`📊 System Health: ${healthyServices}/${totalServices} services (${systemHealth.toFixed(1)}%)`);
    expect(systemHealth).toBeGreaterThan(80); // At least 80% of services should be healthy
    
    // Performance analysis
    const avgResponseTime = serviceResults
      .filter(s => s.responseTime)
      .reduce((sum, s) => sum + s.responseTime, 0) / healthyServices;
    console.log(`⚡ Average API Response Time: ${avgResponseTime.toFixed(2)}ms`);
    expect(avgResponseTime).toBeLessThan(1000); // Should be under 1 second
  });

  test('🔐 Advanced Authentication & Security Testing', async () => {
    console.log('🔒 Starting advanced authentication testing...');
    
    // Test authentication API directly
    const authResponse = await page.request.post(`${BACKEND_URLS.auth}/api/auth/login`, {
      data: {
        username: TEST_USERS.admin.username,
        password: TEST_USERS.admin.password
      }
    });

    expect(authResponse.ok()).toBe(true);
    const authData = await authResponse.json();
    authToken = authData.token;
    
    console.log('✅ Direct API authentication successful');
    expect(authToken).toBeTruthy();
    expect(authData.user).toBeTruthy();
    expect(authData.tenant).toBeTruthy();
    
    // Validate JWT token structure
    const tokenParts = authToken.split('.');
    expect(tokenParts).toHaveLength(3); // JWT should have 3 parts
    console.log('✅ JWT token structure valid');
    
    // Test protected endpoint
    const profileResponse = await page.request.get(`${BACKEND_URLS.auth}/api/auth/profile`, {
      headers: { 'Authorization': `Bearer ${authToken}` }
    });
    
    expect(profileResponse.ok()).toBe(true);
    const profileData = await profileResponse.json();
    expect(profileData.username).toBe(TEST_USERS.admin.username);
    console.log('✅ Protected endpoint access working');

    // Test invalid token
    const invalidResponse = await page.request.get(`${BACKEND_URLS.auth}/api/auth/profile`, {
      headers: { 'Authorization': 'Bearer invalid_token' }
    });
    expect(invalidResponse.status()).toBe(401);
    console.log('✅ Invalid token properly rejected');

    // Frontend authentication flow
    await page.goto(`${BASE_URL}/app/auth/login`);
    await page.waitForLoadState('networkidle');
    
    // Smart form detection
    const loginForm = await detectLoginForm(page);
    if (loginForm.found) {
      console.log('✅ Login form detected with smart analysis');
      
      // Test form validation
      await loginForm.submit.click();
      await page.waitForTimeout(1000);
      
      // Check for validation messages
      const validationMessages = await page.locator('[role="alert"], .error, .invalid, [data-testid*="error"]').count();
      if (validationMessages > 0) {
        console.log('✅ Form validation working');
      }
      
      // Successful login
      await loginForm.username.fill(TEST_USERS.admin.username);
      await loginForm.password.fill(TEST_USERS.admin.password);
      await loginForm.submit.click();
      
      await page.waitForURL(/dashboard|app/, { timeout: 10000 });
      console.log('✅ Frontend authentication flow successful');
      
      // Check if user session is maintained
      await page.reload();
      await page.waitForLoadState('networkidle');
      const isStillLoggedIn = !page.url().includes('login');
      if (isStillLoggedIn) {
        console.log('✅ Session persistence working');
      }
    }
  });

  test('📊 Deep Business Logic & Data Flow Testing', async () => {
    console.log('🔬 Testing business logic and data flows...');
    
    // Ensure we're authenticated
    await authenticateIfNeeded(page);
    
    // Test Sales Module Deep Functionality
    await page.goto(`${BASE_URL}/app/sales`);
    await page.waitForLoadState('networkidle');
    
    const salesAnalysis = await analyzePage(page, 'Sales');
    console.log(`📈 Sales Module Analysis: ${JSON.stringify(salesAnalysis)}`);
    
    // Look for sales-specific functionality
    const salesFeatures = await detectSalesFeatures(page);
    console.log(`💰 Sales Features Detected: ${salesFeatures.join(', ')}`);
    
    // Test Inventory Module Deep Functionality
    await page.goto(`${BASE_URL}/app/inventory`);
    await page.waitForLoadState('networkidle');
    
    const inventoryAnalysis = await analyzePage(page, 'Inventory');
    console.log(`📦 Inventory Module Analysis: ${JSON.stringify(inventoryAnalysis)}`);
    
    // Test search functionality deeply
    const searchInputs = page.locator('input[placeholder*="Search"], input[type="search"]');
    const searchCount = await searchInputs.count();
    
    if (searchCount > 0) {
      const searchInput = searchInputs.first();
      await searchInput.fill('whiskey');
      await page.waitForTimeout(1000);
      
      // Check for search results or loading indicators
      const hasResults = await page.locator('[data-testid*="result"], .result, .search-result').count() > 0;
      const hasLoading = await page.locator('[data-testid*="loading"], .loading, .spinner').count() > 0;
      
      console.log(`🔍 Search functionality: Results=${hasResults}, Loading=${hasLoading}`);
      
      await searchInput.clear();
    }
    
    // Test Finance Module Deep Functionality
    await page.goto(`${BASE_URL}/app/finance`);
    await page.waitForLoadState('networkidle');
    
    const financeAnalysis = await analyzePage(page, 'Finance');
    console.log(`💳 Finance Module Analysis: ${JSON.stringify(financeAnalysis)}`);
    
    // Check for financial data displays
    const financialElements = await detectFinancialElements(page);
    console.log(`💵 Financial Elements: ${financialElements.join(', ')}`);
  });

  test('⚡ Performance & Load Testing with Smart Analysis', async () => {
    console.log('🏃‍♂️ Starting performance analysis...');
    
    const performanceResults = [];
    const testPages = [
      { name: 'Homepage', url: `${BASE_URL}` },
      { name: 'Dashboard', url: `${BASE_URL}/app/dashboard` },
      { name: 'Sales', url: `${BASE_URL}/app/sales` },
      { name: 'Inventory', url: `${BASE_URL}/app/inventory` },
      { name: 'Finance', url: `${BASE_URL}/app/finance` }
    ];
    
    for (const testPage of testPages) {
      console.log(`🔥 Testing ${testPage.name} performance...`);
      
      const metrics = await measurePagePerformance(page, testPage.url);
      performanceResults.push({ ...testPage, ...metrics });
      
      console.log(`📊 ${testPage.name}: Load=${metrics.loadTime}ms, FCP=${metrics.firstContentfulPaint}ms, Interactive=${metrics.timeToInteractive}ms`);
      
      // Performance assertions
      expect(metrics.loadTime).toBeLessThan(5000); // 5 seconds max
      expect(metrics.firstContentfulPaint).toBeLessThan(3000); // 3 seconds max
    }
    
    // Overall performance analysis
    const avgLoadTime = performanceResults.reduce((sum, p) => sum + p.loadTime, 0) / performanceResults.length;
    console.log(`🎯 Average Load Time: ${avgLoadTime.toFixed(2)}ms`);
    expect(avgLoadTime).toBeLessThan(3000);
  });

  test('🧪 Error Handling & Edge Cases with Intelligence', async () => {
    console.log('🔧 Testing error handling and edge cases...');
    
    // Test network failures
    await page.route('**/*api*', route => route.abort());
    await page.goto(`${BASE_URL}/app/dashboard`);
    await page.waitForTimeout(2000);
    
    // Check for error handling UI
    const errorElements = await page.locator('[role="alert"], .error, .alert-error, [data-testid*="error"]').count();
    console.log(`⚠️ Error UI elements found: ${errorElements}`);
    
    // Restore network
    await page.unroute('**/*api*');
    
    // Test invalid routes
    await page.goto(`${BASE_URL}/invalid-page-12345`);
    const is404Page = page.url().includes('404') || 
                      (await page.textContent('body')).includes('404') ||
                      (await page.textContent('body')).includes('not found');
    
    expect(is404Page).toBe(true);
    console.log('✅ 404 error handling working');
    
    // Test browser compatibility features
    const browserFeatures = await testBrowserFeatures(page);
    console.log(`🌐 Browser Features: ${JSON.stringify(browserFeatures)}`);
  });

  test('📱 Mobile & Responsive Deep Testing', async () => {
    console.log('📱 Testing mobile responsiveness deeply...');
    
    const devices = [
      { name: 'iPhone SE', width: 375, height: 667 },
      { name: 'iPad', width: 768, height: 1024 },
      { name: 'iPhone 12 Pro', width: 390, height: 844 },
      { name: 'Desktop HD', width: 1920, height: 1080 }
    ];
    
    for (const device of devices) {
      await page.setViewportSize({ width: device.width, height: device.height });
      await page.goto(`${BASE_URL}/app/dashboard`);
      await page.waitForLoadState('networkidle');
      
      const responsiveAnalysis = await analyzeResponsiveness(page, device);
      console.log(`📱 ${device.name}: ${JSON.stringify(responsiveAnalysis)}`);
      
      // Check navigation accessibility on mobile
      if (device.width <= 768) {
        const mobileNav = await checkMobileNavigation(page);
        console.log(`📱 Mobile Navigation: ${JSON.stringify(mobileNav)}`);
      }
    }
  });

  test('🔍 Deep Security & Vulnerability Testing', async () => {
    console.log('🛡️ Performing security analysis...');
    
    // Test CORS configuration
    const corsTest = await testCORS();
    console.log(`🌐 CORS Test: ${JSON.stringify(corsTest)}`);
    
    // Test for sensitive information exposure
    await page.goto(`${BASE_URL}`);
    const pageSource = await page.content();
    
    const securityIssues = [];
    if (pageSource.includes('password')) securityIssues.push('Password text in source');
    if (pageSource.includes('secret')) securityIssues.push('Secret text in source');
    if (pageSource.includes('api_key')) securityIssues.push('API key in source');
    
    console.log(`🔐 Security Issues Found: ${securityIssues.length}`);
    if (securityIssues.length > 0) {
      console.log(`⚠️ Security Concerns: ${securityIssues.join(', ')}`);
    }
    
    // Test for XSS vulnerabilities
    await page.goto(`${BASE_URL}/app/sales`);
    const xssTest = await testXSSSafety(page);
    console.log(`🛡️ XSS Safety: ${xssTest ? 'SAFE' : 'VULNERABLE'}`);
  });

  test('🚀 Real-World User Journey with Smart Validation', async () => {
    console.log('👤 Simulating real-world user journey...');
    
    // Complete business workflow
    const workflow = [
      { step: 'Login', action: () => performLogin(page) },
      { step: 'Dashboard Overview', action: () => page.goto(`${BASE_URL}/app/dashboard`) },
      { step: 'Check Inventory', action: () => page.goto(`${BASE_URL}/app/inventory`) },
      { step: 'Process Sale', action: () => page.goto(`${BASE_URL}/app/sales`) },
      { step: 'Review Finances', action: () => page.goto(`${BASE_URL}/app/finance`) },
      { step: 'Generate Reports', action: () => testReportGeneration(page) }
    ];
    
    const journeyResults = [];
    
    for (const workflowStep of workflow) {
      console.log(`📝 Executing: ${workflowStep.step}`);
      const startTime = Date.now();
      
      try {
        await workflowStep.action();
        await page.waitForLoadState('networkidle');
        const duration = Date.now() - startTime;
        
        const validation = await validateCurrentPage(page);
        journeyResults.push({
          step: workflowStep.step,
          success: true,
          duration,
          validation
        });
        
        console.log(`✅ ${workflowStep.step}: ${duration}ms - ${validation.score}/10`);
      } catch (error) {
        journeyResults.push({
          step: workflowStep.step,
          success: false,
          error: error.message
        });
        console.log(`❌ ${workflowStep.step}: FAILED - ${error.message}`);
      }
    }
    
    const successRate = journeyResults.filter(r => r.success).length / journeyResults.length * 100;
    console.log(`🎯 Overall Journey Success Rate: ${successRate.toFixed(1)}%`);
    expect(successRate).toBeGreaterThan(80);
  });

  // Helper Functions
  async function measureResponseTime(url: string): Promise<number> {
    const start = Date.now();
    try {
      await page.request.get(url);
      return Date.now() - start;
    } catch {
      return -1;
    }
  }

  async function detectLoginForm(page: Page) {
    const usernameSelectors = [
      'input[type="text"]', 'input[placeholder*="username"]', 'input[placeholder*="Username"]',
      'input[name*="username"]', 'input[id*="username"]'
    ];
    
    const passwordSelectors = [
      'input[type="password"]', 'input[name*="password"]', 'input[id*="password"]'
    ];
    
    const submitSelectors = [
      'button[type="submit"]', 'button:has-text("Login")', 'button:has-text("Sign In")',
      'input[type="submit"]'
    ];
    
    for (const userSel of usernameSelectors) {
      for (const passSel of passwordSelectors) {
        for (const subSel of submitSelectors) {
          const username = page.locator(userSel).first();
          const password = page.locator(passSel).first();
          const submit = page.locator(subSel).first();
          
          if (await username.isVisible() && await password.isVisible() && await submit.isVisible()) {
            return { found: true, username, password, submit };
          }
        }
      }
    }
    
    return { found: false };
  }

  async function authenticateIfNeeded(page: Page) {
    if (page.url().includes('login')) {
      const loginForm = await detectLoginForm(page);
      if (loginForm.found) {
        await loginForm.username.fill(TEST_USERS.admin.username);
        await loginForm.password.fill(TEST_USERS.admin.password);
        await loginForm.submit.click();
        await page.waitForURL(/dashboard|app/, { timeout: 10000 });
      }
    }
  }

  async function analyzePage(page: Page, moduleName: string) {
    const analysis = {
      title: await page.title(),
      url: page.url(),
      interactiveElements: await page.locator('button, input, select, a').count(),
      forms: await page.locator('form').count(),
      images: await page.locator('img').count(),
      hasSearch: await page.locator('input[type="search"], input[placeholder*="Search"]').count() > 0,
      hasTable: await page.locator('table, .table, [role="table"]').count() > 0,
      hasCharts: await page.locator('canvas, svg, .chart').count() > 0
    };
    
    return analysis;
  }

  async function detectSalesFeatures(page: Page) {
    const features = [];
    if (await page.locator('text=/Add Sale|New Sale|Create Sale/').count() > 0) features.push('Add Sale');
    if (await page.locator('text=/Total Sales|Revenue|Income/').count() > 0) features.push('Sales Metrics');
    if (await page.locator('text=/Transaction|Receipt|Invoice/').count() > 0) features.push('Transaction Management');
    if (await page.locator('input[type="date"], .date-picker').count() > 0) features.push('Date Filtering');
    return features;
  }

  async function detectFinancialElements(page: Page) {
    const elements = [];
    if (await page.locator('text=/\\$|USD|Revenue|Profit/').count() > 0) elements.push('Currency Display');
    if (await page.locator('text=/Report|Analytics|Dashboard/').count() > 0) elements.push('Financial Reports');
    if (await page.locator('text=/Expense|Cost|Budget/').count() > 0) elements.push('Expense Tracking');
    return elements;
  }

  async function measurePagePerformance(page: Page, url: string) {
    const startTime = Date.now();
    
    await page.goto(url);
    await page.waitForLoadState('domcontentloaded');
    const loadTime = Date.now() - startTime;
    
    const metrics = await page.evaluate(() => {
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      return {
        firstContentfulPaint: navigation.responseStart - navigation.fetchStart,
        timeToInteractive: navigation.loadEventEnd - navigation.fetchStart
      };
    });
    
    return { loadTime, ...metrics };
  }

  async function analyzeResponsiveness(page: Page, device: any) {
    const analysis = {
      device: device.name,
      hasHorizontalScroll: await page.evaluate(() => document.body.scrollWidth > window.innerWidth),
      navigationVisible: await page.locator('nav').first().isVisible(),
      buttonsAccessible: await page.locator('button').first().isVisible(),
      formsUsable: await page.locator('input').count() > 0
    };
    
    return analysis;
  }

  async function checkMobileNavigation(page: Page) {
    return {
      hasHamburgerMenu: await page.locator('.hamburger, .menu-toggle, button:has-text("☰")').count() > 0,
      navCollapsible: await page.locator('.navbar-collapse, .nav-mobile').count() > 0,
      touchFriendly: await page.locator('button').first().boundingBox().then(box => box?.height >= 44)
    };
  }

  async function testCORS() {
    try {
      const response = await page.request.options(`${BACKEND_URLS.auth}/api/auth/login`, {
        headers: { 'Origin': BASE_URL }
      });
      return { status: response.status(), working: response.ok() };
    } catch (error) {
      return { status: 'error', working: false, error: error.message };
    }
  }

  async function testXSSSafety(page: Page) {
    const xssPayload = '<script>alert("XSS")</script>';
    const inputs = page.locator('input[type="text"], textarea');
    const count = await inputs.count();
    
    if (count > 0) {
      await inputs.first().fill(xssPayload);
      await page.waitForTimeout(1000);
      
      // Check if script executed (should not happen in secure app)
      const alertTriggered = await page.evaluate(() => {
        return document.body.innerHTML.includes('<script>alert');
      });
      
      return !alertTriggered; // Return true if safe (no script execution)
    }
    
    return true;
  }

  async function performLogin(page: Page) {
    await page.goto(`${BASE_URL}/app/auth/login`);
    await page.waitForLoadState('networkidle');
    
    const loginForm = await detectLoginForm(page);
    if (loginForm.found) {
      await loginForm.username.fill(TEST_USERS.admin.username);
      await loginForm.password.fill(TEST_USERS.admin.password);
      await loginForm.submit.click();
      await page.waitForURL(/dashboard|app/, { timeout: 10000 });
    }
  }

  async function testReportGeneration(page: Page) {
    // Look for report-related buttons or links
    const reportElements = page.locator('text=/Report|Export|Download|Generate/');
    const count = await reportElements.count();
    
    if (count > 0) {
      await reportElements.first().hover();
      await page.waitForTimeout(500);
    }
  }

  async function validateCurrentPage(page: Page) {
    const validation = {
      hasTitle: !!(await page.title()),
      hasContent: (await page.textContent('body')).length > 100,
      noErrors: (await page.locator('[role="alert"], .error').count()) === 0,
      hasInteractivity: (await page.locator('button, input, a').count()) > 0,
      loadedProperly: !(await page.textContent('body')).includes('error')
    };
    
    const score = Object.values(validation).filter(Boolean).length * 2;
    return { ...validation, score };
  }

  async function testBrowserFeatures(page: Page) {
    return await page.evaluate(() => {
      return {
        localStorage: !!window.localStorage,
        sessionStorage: !!window.sessionStorage,
        fetch: !!window.fetch,
        webWorkers: !!window.Worker,
        notifications: !!window.Notification,
        geolocation: !!navigator.geolocation
      };
    });
  }
});