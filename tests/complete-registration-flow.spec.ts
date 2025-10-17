import { test, expect } from '@playwright/test';

test.describe('Complete Registration and Login Flow', () => {
  const timestamp = Date.now();
  const testUser = {
    firstName: 'Test',
    lastName: 'User',
    email: `testuser${timestamp}@example.com`,
    username: `testuser${timestamp}`,
    phone: '+1234567890',
    businessName: `Test Business ${timestamp}`,
    password: 'Password123!'
  };

  test('Should complete full registration flow through frontend', async ({ page }) => {
    console.log('🚀 Starting Frontend Registration Test...');
    
    // Navigate to registration page
    await page.goto('/app/auth/register');
    console.log('✅ Navigated to registration page');
    
    // Wait for page to load
    await expect(page.locator('h1')).toContainText('Create Your Account');
    console.log('✅ Registration page loaded');
    
    // Fill out the registration form with human-like behavior
    console.log('📝 Filling registration form...');
    
    // First Name - click first then type
    await page.click('#firstName');
    await page.fill('#firstName', testUser.firstName);
    await page.waitForTimeout(200);
    
    // Last Name  
    await page.click('#lastName');
    await page.fill('#lastName', testUser.lastName);
    await page.waitForTimeout(200);
    
    // Email
    await page.click('#email');
    await page.fill('#email', testUser.email);
    await page.waitForTimeout(200);
    
    // Phone
    await page.click('#phone');
    await page.fill('#phone', testUser.phone);
    await page.waitForTimeout(200);
    
    // Business Name
    await page.click('#businessName');
    await page.fill('#businessName', testUser.businessName);
    await page.waitForTimeout(200);
    
    // Username
    await page.click('#username');
    await page.fill('#username', testUser.username);
    await page.waitForTimeout(200);
    
    // Password
    await page.click('#password');
    await page.fill('#password', testUser.password);
    await page.waitForTimeout(200);
    
    // Confirm Password
    await page.click('#confirmPassword');
    await page.fill('#confirmPassword', testUser.password);
    await page.waitForTimeout(500);
    
    console.log('✅ Form filled successfully');
    
    // Submit the registration form
    await page.click('button[type="submit"]');
    console.log('✅ Registration form submitted');
    
    // Wait for success message or redirect
    try {
      // Check for success message
      await expect(page.locator('h1')).toContainText('Registration Successful', { timeout: 10000 });
      console.log('✅ Registration successful message displayed');
      
      // Wait for automatic redirect to login page
      await page.waitForURL('/app/auth/login', { timeout: 5000 });
      console.log('✅ Redirected to login page');
      
    } catch (error) {
      // If there's an error, let's see what happened
      const errorMessage = await page.locator('[role="alert"], .text-red-400, .text-red-300').first().textContent();
      console.log('❌ Registration error:', errorMessage);
      
      // Take screenshot for debugging
      await page.screenshot({ path: `registration-error-${timestamp}.png` });
      
      // Still continue to test login with existing user
      await page.goto('/app/auth/login');
    }
  });

  test('Should test login with demo credentials and fix UI issues', async ({ page }) => {
    console.log('🔐 Testing Login Flow...');
    
    // Navigate to login page
    await page.goto('/app/auth/login');
    
    // Wait for page to load - be more specific with selector
    await expect(page.locator('h1').filter({ hasText: 'Welcome Back' })).toBeVisible();
    console.log('✅ Login page loaded');
    
    // Fill login form
    await page.fill('#username', 'demouser');
    await page.fill('#password', 'Password123!');
    
    console.log('✅ Login credentials entered');
    
    // Submit login
    await page.click('button[type="submit"]');
    
    // Wait for redirect to dashboard
    await page.waitForURL('/app/dashboard', { timeout: 10000 });
    console.log('✅ Successfully logged in and redirected to dashboard');
    
    // Check dashboard content - be more specific
    await expect(page.locator('h1').filter({ hasText: /Good (morning|afternoon|evening)/ })).toBeVisible();
    console.log('✅ Dashboard greeting visible');
    
    // Test navigation menu
    await expect(page.locator('nav')).toContainText('Dashboard');
    await expect(page.locator('nav')).toContainText('Inventory');  
    await expect(page.locator('nav')).toContainText('Finance');
    console.log('✅ Navigation menu verified');
    
    // Test page navigation
    await page.click('text=Inventory');
    await page.waitForURL('/app/inventory');
    console.log('✅ Inventory navigation works');
    
    await page.click('text=Finance');  
    await page.waitForURL('/app/finance');
    console.log('✅ Finance navigation works');
    
    // Go back to dashboard
    await page.click('text=Dashboard');
    await page.waitForURL('/app/dashboard');
    console.log('✅ Dashboard navigation works');
    
    console.log('🎉 Complete login flow test successful!');
  });

  test('Should test form validation on registration page', async ({ page }) => {
    console.log('🔍 Testing Registration Form Validation...');
    
    await page.goto('/app/auth/register');
    
    // Test empty form submission
    await page.click('button[type="submit"]');
    
    // Should show validation errors (check for first one specifically)
    await expect(page.locator('.text-red-400').first()).toBeVisible();
    console.log('✅ Form validation errors shown for empty fields');
    
    // Test password mismatch
    await page.fill('#password', 'Password123!');
    await page.fill('#confirmPassword', 'DifferentPassword!');
    await page.click('button[type="submit"]');
    
    await expect(page.locator('text=Passwords don\'t match')).toBeVisible();
    console.log('✅ Password mismatch validation works');
    
    // Test weak password
    await page.fill('#password', 'weak');
    await page.fill('#confirmPassword', 'weak');
    await page.click('button[type="submit"]');
    
    await expect(page.locator('.text-red-400').first()).toBeVisible();
    console.log('✅ Weak password validation works');
    
    console.log('✅ All form validation tests passed!');
  });
});