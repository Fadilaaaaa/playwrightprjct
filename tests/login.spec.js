// tests/login.spec.js
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test('Login successful', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('test.qa2', 'GposLite*');

  // validasi login sukses
  await expect(loginPage.getDashboardIndicator()).toBeVisible();
});