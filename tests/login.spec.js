import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Login valid', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('Admin', 'admin123');

  await expect(page).toHaveURL(/dashboard/);
});

test('Login invalid password', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('Admin', 'salah123');

  await expect(page.getByText('Invalid credentials'))
    .toBeVisible({ timeout: 10000 });
});

test('Login empty field', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await page.click('button[type="submit"]');

  await expect(page.getByText('Required').first()).toBeVisible();
});