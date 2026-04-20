// pages/LoginPage.js
class LoginPage {
  constructor(page) {
    this.page = page;

    this.usernameInput = page.getByRole('textbox', { name: 'Masukan email atau username' });
    this.passwordInput = page.getByRole('textbox', { name: 'Masukan kata kunci' });
    this.loginButton = page.getByRole('button', { name: 'Masuk' });

    // indikator login sukses (sesuaikan dengan app kamu)
    this.dashboardIndicator = page.getByRole('link', { name: /MINI3/i });
  }

  async goto() {
    await this.page.goto('https://mini3.gpos.id/');
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  getDashboardIndicator() {
    return this.dashboardIndicator;
  }
}

module.exports = { LoginPage };