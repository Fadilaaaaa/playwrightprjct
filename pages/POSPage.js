// pages/POSPage.js
class POSPage {
  constructor(page) {
    this.page = page;

    // ===== MENU =====
    this.transaksiMenu = page.getByRole('link', { name: 'Transaksi' });
    this.penjualanMenu = page.getByRole('link', { name: 'Penjualan', exact: true });
    this.bukaPOS = page.getByRole('link', { name: 'Buka POS' });

    // ===== CUSTOMER =====
    this.customerButton = page.getByText('Customer [CTRL+ALT+C]');
    this.searchInput = page.getByPlaceholder('Search...');
    this.insertButton = page.getByTitle('Insert');

    // ===== DOCTOR =====
    this.doctorInput = page.getByRole('textbox', { name: 'Enter Doctor' });

    // ===== ITEM =====
    this.searchItemButton = page.getByTitle('Search Item');
    this.searchItemInput = page.getByPlaceholder('Cari Item Spesifik...');
    this.addItemButton = page.getByTitle('Add Item To List');

    // ===== SAVE =====
    this.saveButton = page.getByRole('button', { name: /Save Transaction/i });

    // ===== SEARCH TRANSACTION =====
    this.searchTransBtn = page.getByRole('button', { name: /Search Trans/i });
    this.printButton = page.getByTitle('Print').first();
  }

  // ===============================
  // 🔥 GLOBAL HELPER
  // ===============================
  async disablePrintPopup() {
    await this.page.addInitScript(() => {
      window.print = () => {};
      window.onbeforeprint = null;
      window.onafterprint = null;
    });
  }

  // ===============================
  // 🚀 OPEN POS
  // ===============================
  async openPOS() {
    await this.transaksiMenu.click();
    await this.penjualanMenu.click();
    await this.bukaPOS.click();

    await this.page.waitForURL(/point-of-sales/);
  }

  // ===============================
  // 👤 CUSTOMER
  // ===============================
  async selectCustomer(name, code) {
    await this.customerButton.click();
    await this.page.getByRole('button').first().click();

    await this.searchInput.fill(name);
    await this.page.getByRole('gridcell', { name: code }).waitFor();

    await this.page.getByRole('gridcell', { name: code }).click();
    await this.insertButton.click();
  }

  // ===============================
  // 👨‍⚕️ DOCTOR
  // ===============================
  async selectDoctor(name, code) {
    await this.doctorInput.fill(name);
    await this.page.getByRole('button').nth(1).click();

    await this.searchInput.fill(name);
    await this.page.getByRole('gridcell', { name: code }).waitFor();

    await this.page.getByRole('gridcell', { name: code }).click();
    await this.insertButton.click();
  }

  // ===============================
  // 📦 ITEM
  // ===============================
  async addItem(name, code) {
  await this.searchItemButton.click();
  await this.searchItemInput.fill(name);

  const row = this.page.getByRole('row', { name: new RegExp(code) });

  await row.waitFor(); // ganti expect

  await row.getByTitle('Insert').click();

  await this.addItemButton.click();
}

  // ===============================
  // 💾 SAVE TRANSACTION
  // ===============================
  async saveTransaction() {
    await this.saveButton.click();
  }

  // ===============================
  // 🧾 HANDLE INVOICE (IFRAME)
  // ===============================
  async getInvoiceData() {
    await this.page.waitForSelector('iframe.venoframe', { timeout: 15000 });

    const frame = this.page.frameLocator('iframe.venoframe');

    await frame.locator('text=Total Nilai').waitFor();

    const getValue = async (label) => {
      const row = await frame.locator(`text=${label}`).locator('..').innerText();
      return row.split(':')[1]?.trim();
    };

    return {
      total: await getValue('Total Nilai'),
      customer: await getValue('Pelanggan'),
      kasir: await getValue('Kasir'),
    };
  }

async closePrintPreview() {
  // Locate the close button using the text suggested by the inspector
  const closeButton = this.page.getByText('×');

  // Wait for the button to appear and become interactive
  await closeButton.waitFor({ state: 'visible', timeout: 10000 });

  // Click the close button
  await closeButton.click();

  // Wait for the button (and consequently the modal) to disappear
  await closeButton.waitFor({ state: 'hidden' });
}


  // ===============================
  // 🔍 SEARCH TRANSACTION
  // ===============================
  async searchAndSelectTransaction(storeName = 'GPOS MINI') {
    await this.searchTransBtn.click();

    await this.page
      .getByRole('gridcell', { name: new RegExp(storeName, 'i') })
      .first()
      .click();
  }

async openFakturDetail(page) {
  await page.getByRole('link', { name: /SO-/i }).first().click();

  await page.waitForLoadState('networkidle');

  const frame = page.frameLocator('#__next iframe');

  return { page, frame };
}
async getCreatedSONumber() {
  const soNumber = await this.page
    .locator('a[href*="/sales-invoice/edit/"]')
    .first()
    .textContent();

  return soNumber?.trim();
}
}

module.exports = { POSPage };