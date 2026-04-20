// fixtures/baseTest.js
require('dotenv').config();

const base = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { POSPage } = require('../pages/PosPage');

exports.test = base.test.extend({
  pos: async ({ page }, use) => {

    // ========================
    // LOGIN
    // ========================
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(
      process.env.USERNAME,
      process.env.PASSWORD
    );

    // ========================
    // POS
    // ========================
    const pos = new POSPage(page);
    await pos.openPOS();

    await use(pos);
  },
});

exports.expect = base.expect;