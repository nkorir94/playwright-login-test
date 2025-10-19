import { test, expect } from '@playwright/test';
import { readExcelData } from './utils/excelReader.js';

const testData = readExcelData('tests/data/loginData.xlsx', 'Sheet1');

// 👇 To confirm Excel data
console.log('Excel Data:', testData);

test.describe('OrangeHRM Data-Driven Login Tests', () => {
  for (const [index, data] of testData.entries()) {
    test(`Login test #${index + 1} for user: ${data.username}`, async ({ page }) => {
      await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

      await page.fill('input[name="username"]', data.username);
      await page.fill('input[name="password"]', data.password);
      await page.click('button[type="submit"]');

      try {
        if (data.expectedResult === 'success') {
          await expect(page).toHaveURL(/dashboard/);
          console.log(`✅ Login successful for ${data.username}`);
        } else {
          await expect(page.locator('.oxd-alert-content')).toBeVisible();
          console.log(`❌ Login failed for ${data.username}`);
        }
      } finally {
        // 📸 Take a screenshot for each test (pass or fail)
        await page.screenshot({ 
          path: `screenshots/test_${index + 1}_${data.username}.png`, 
          fullPage: true 
        });

        // 🧾 Attach screenshot to Allure report
        test.info().attach(`Screenshot_${data.username}`, {
          path: `screenshots/test_${index + 1}_${data.username}.png`,
          contentType: 'image/png'
        });
      }
    });
  }
});
