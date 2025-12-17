const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const SCREENSHOTS_DIR = path.join(__dirname, 'screenshots');

// Ensure screenshots directory exists
if (!fs.existsSync(SCREENSHOTS_DIR)) {
  fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });
}

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function takeScreenshot(page, url, filename) {
  console.log(`Taking screenshot of ${url}...`);
  await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });
  await delay(2000); // Wait for any animations
  const filepath = path.join(SCREENSHOTS_DIR, filename);
  await page.screenshot({ 
    path: filepath, 
    fullPage: true,
    type: 'png'
  });
  console.log(`Saved: ${filepath}`);
}

async function main() {
  const browser = await puppeteer.launch({ 
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080 });

  const baseUrl = 'http://localhost:3000';

  try {
    // Main Pages
    console.log('Taking screenshots of main pages...');
    await takeScreenshot(page, `${baseUrl}`, '01-homepage.png');
    await takeScreenshot(page, `${baseUrl}/tours`, '02-tours-page.png');
    await takeScreenshot(page, `${baseUrl}/transfers`, '03-transfers-page.png');
    await takeScreenshot(page, `${baseUrl}/about`, '04-about-page.png');
    await takeScreenshot(page, `${baseUrl}/contact`, '05-contact-page.png');
    await takeScreenshot(page, `${baseUrl}/login`, '06-login-page.png');
    await takeScreenshot(page, `${baseUrl}/register`, '07-register-page.png');

    // User Scenario - Need to register/login first
    console.log('\nTaking screenshots of user scenario...');
    
    // Register a user (create test user)
    await page.goto(`${baseUrl}/register`, { waitUntil: 'networkidle0' });
    await delay(1000);
    await page.screenshot({ path: path.join(SCREENSHOTS_DIR, '08-user-register-form-empty.png'), fullPage: true });
    
    const testEmail = `testuser${Date.now()}@example.com`;
    await page.type('input#firstName', 'Test', { delay: 50 });
    await page.type('input#lastName', 'User', { delay: 50 });
    await page.type('input#email', testEmail, { delay: 50 });
    await page.type('input#phone', '123456789', { delay: 50 });
    await page.type('input#password', 'password123', { delay: 50 });
    await page.screenshot({ path: path.join(SCREENSHOTS_DIR, '08-user-register-form-filled.png'), fullPage: true });
    await page.click('button[type="submit"]');
    await page.waitForNavigation({ waitUntil: 'networkidle0', timeout: 10000 }).catch(() => {});
    await delay(2000);
    await page.screenshot({ path: path.join(SCREENSHOTS_DIR, '09-user-after-register.png'), fullPage: true });

    // If registration didn't work, try login with a known user
    if (page.url().includes('/login')) {
      await delay(1000);
      await page.evaluate(() => {
        const emailInput = document.querySelector('input[type="email"]');
        const passwordInput = document.querySelector('input[type="password"]');
        if (emailInput) emailInput.value = '';
        if (passwordInput) passwordInput.value = '';
      });
      // Try with driver account as regular user (if they can access dashboard)
      await page.type('input[type="email"]', 'driver1@bookit.am', { delay: 50 });
      await page.type('input[type="password"]', 'password123', { delay: 50 });
      await page.click('button[type="submit"]');
      await page.waitForNavigation({ waitUntil: 'networkidle0', timeout: 10000 }).catch(() => {});
      await delay(2000);
      await page.screenshot({ path: path.join(SCREENSHOTS_DIR, '09-user-login.png'), fullPage: true });
    }

    // Dashboard
    await takeScreenshot(page, `${baseUrl}/dashboard`, '10-user-dashboard.png');

    // Browse tours
    await takeScreenshot(page, `${baseUrl}/tours`, '11-user-browse-tours.png');
    
    // Tour detail page (if available)
    try {
      const tourLinks = await page.$$eval('a[href*="/tours/"]', links => links.map(l => l.href));
      if (tourLinks.length > 0) {
        await page.goto(tourLinks[0], { waitUntil: 'networkidle0' });
        await delay(2000);
        await page.screenshot({ path: path.join(SCREENSHOTS_DIR, '12-user-tour-detail.png'), fullPage: true });
        
        // Try to fill booking form (if visible)
        const startDateInput = await page.$('input[type="date"]');
        if (startDateInput) {
          const tomorrow = new Date();
          tomorrow.setDate(tomorrow.getDate() + 1);
          const dateStr = tomorrow.toISOString().split('T')[0];
          await startDateInput.type(dateStr, { delay: 50 });
          await delay(500);
          await page.screenshot({ path: path.join(SCREENSHOTS_DIR, '12b-user-tour-booking-form.png'), fullPage: true });
        }
      }
    } catch (e) {
      console.log('Could not capture tour detail:', e.message);
    }

    // Transfers page
    await takeScreenshot(page, `${baseUrl}/transfers`, '13-user-transfers-page.png');

    // Admin Scenario
    console.log('\nTaking screenshots of admin scenario...');
    
    // Logout first
    await page.goto(`${baseUrl}/api/auth/logout`, { method: 'POST' }).catch(() => {});
    await delay(1000);

    // Login as admin (using seed data)
    await page.goto(`${baseUrl}/login`, { waitUntil: 'networkidle0' });
    await delay(1000);
    await page.evaluate(() => {
      const emailInput = document.querySelector('input[type="email"]');
      const passwordInput = document.querySelector('input[type="password"]');
      if (emailInput) emailInput.value = '';
      if (passwordInput) passwordInput.value = '';
    });
    await page.type('input[type="email"]', 'admin@bookit.am', { delay: 50 });
    await page.type('input[type="password"]', 'password123', { delay: 50 });
    await page.click('button[type="submit"]');
    await page.waitForNavigation({ waitUntil: 'networkidle0', timeout: 10000 }).catch(() => {});
    await delay(2000);
    await page.screenshot({ path: path.join(SCREENSHOTS_DIR, '14-admin-login.png'), fullPage: true });

    // Admin Dashboard
    await takeScreenshot(page, `${baseUrl}/admin`, '15-admin-dashboard.png');
    
    // Admin Orders
    await takeScreenshot(page, `${baseUrl}/admin/orders`, '16-admin-orders.png');
    
    // Admin Tours
    await takeScreenshot(page, `${baseUrl}/admin/tours`, '17-admin-tours.png');
    
    // Admin Users
    await takeScreenshot(page, `${baseUrl}/admin/users`, '18-admin-users.png');
    
    // Admin Drivers
    await takeScreenshot(page, `${baseUrl}/admin/drivers`, '19-admin-drivers.png');
    
    // Admin - Assign driver to order (if orders exist)
    try {
      await page.goto(`${baseUrl}/admin/orders`, { waitUntil: 'networkidle0' });
      await delay(2000);
      // Look for assign buttons by finding buttons with "Assign" text
      const assignButton = await page.evaluateHandle(() => {
        const buttons = Array.from(document.querySelectorAll('button'));
        return buttons.find(btn => btn.textContent.includes('Assign'));
      });
      if (assignButton && assignButton.asElement()) {
        await assignButton.asElement().click();
        await delay(1500);
        await page.screenshot({ path: path.join(SCREENSHOTS_DIR, '20-admin-assign-driver-dialog.png'), fullPage: true });
        // Close dialog - look for Cancel or Close button
        const closeButton = await page.evaluateHandle(() => {
          const buttons = Array.from(document.querySelectorAll('button'));
          return buttons.find(btn => btn.textContent.includes('Cancel') || btn.getAttribute('aria-label') === 'Close');
        });
        if (closeButton && closeButton.asElement()) {
          await closeButton.asElement().click();
          await delay(500);
        }
      }
    } catch (e) {
      console.log('Could not capture assign driver dialog:', e.message);
    }

    // Driver Scenario
    console.log('\nTaking screenshots of driver scenario...');
    
    // Logout admin
    await page.goto(`${baseUrl}/api/auth/logout`).catch(() => {});
    await delay(1000);
    
    // Login as driver
    await page.goto(`${baseUrl}/login`, { waitUntil: 'networkidle0' });
    await delay(1000);
    await page.evaluate(() => {
      const emailInput = document.querySelector('input[type="email"]');
      const passwordInput = document.querySelector('input[type="password"]');
      if (emailInput) emailInput.value = '';
      if (passwordInput) passwordInput.value = '';
    });
    await page.type('input[type="email"]', 'driver1@bookit.am', { delay: 50 });
    await page.type('input[type="password"]', 'password123', { delay: 50 });
    await page.click('button[type="submit"]');
    await page.waitForNavigation({ waitUntil: 'networkidle0', timeout: 10000 }).catch(() => {});
    await delay(2000);
    await page.screenshot({ path: path.join(SCREENSHOTS_DIR, '21-driver-login.png'), fullPage: true });
    
    // Driver dashboard
    await takeScreenshot(page, `${baseUrl}/driver`, '22-driver-dashboard.png');
    
    // Driver orders (if available)
    try {
      await delay(1000);
      await page.screenshot({ path: path.join(SCREENSHOTS_DIR, '23-driver-orders.png'), fullPage: true });
      
      // Try to click "Start Order" button if available
      const startButton = await page.evaluateHandle(() => {
        const buttons = Array.from(document.querySelectorAll('button'));
        return buttons.find(btn => btn.textContent.includes('Start'));
      });
      if (startButton && startButton.asElement()) {
        await startButton.asElement().click();
        await delay(1500);
        await page.screenshot({ path: path.join(SCREENSHOTS_DIR, '24-driver-start-order.png'), fullPage: true });
      }
    } catch (e) {
      console.log('Could not capture driver orders:', e.message);
    }

    console.log('\nAll screenshots completed!');

  } catch (error) {
    console.error('Error taking screenshots:', error);
  } finally {
    await browser.close();
  }
}

main().catch(console.error);

