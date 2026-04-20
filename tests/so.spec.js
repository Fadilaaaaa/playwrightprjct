const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { POSPage } = require('../pages/POSPage');

test('Create SO lalu Print Faktur', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const posPage = new POSPage(page);

  // 🔥 disable print popup (WAJIB di awal)
  await posPage.disablePrintPopup();

  // ======================
  // 🔐 LOGIN
  // ======================
  await loginPage.goto();
  await loginPage.login('test.qa2', 'GposLite*');

  await expect(
    page.getByRole('link', { name: 'Transaksi' })
  ).toBeVisible();

  // ======================
  // 🧾 BUAT SO
  // ======================
  await posPage.openPOS();

  await posPage.selectCustomer('daliman', '101387');
  await posPage.selectDoctor('rasio', '5742');
  await posPage.addItem('usana', '2365609');

  // ✅ pastikan item masuk
  await expect(
    page.getByRole('cell', { name: /USANA/i })
  ).toBeVisible();

  await posPage.saveTransaction();

  // ======================
  // 🧾 AMBIL DATA INVOICE
  // ======================
  const invoice = await posPage.getInvoiceData();

  console.log('Invoice:', invoice);

  // ✅ validasi invoice
  expect(invoice.total).toBeTruthy();
  expect(invoice.customer).toMatch(/daliman/i);

  // tutup popup / preview
  await posPage.closePrintPreview();
  // ======================
  // 🔍 SEARCH & PRINT FAKTUR
  // ======================

  // tunggu transaksi muncul (biar tidak miss)
  await page.waitForTimeout(2000);

  await posPage.searchAndSelectTransaction();

const soNumber = (await posPage.getCreatedSONumber())?.trim();

const [popup] = await Promise.all([
  page.waitForEvent('popup'),
  page.getByRole('link', { name: soNumber, exact: true }).click()
]);

const frame = await popup
  .locator('#__next iframe')
  .contentFrame();

await frame.getByText(/Total Tagihan/i).waitFor();
});