// pages/LoginPage.js
const { By, until } = require("selenium-webdriver");

class LoginPage {
  constructor(driver) {
    this.driver = driver;
    this.url = "https://the-internet.herokuapp.com/login";
    this.usernameInput = By.id("username");
    this.passwordInput = By.id("password");
    this.loginButton = By.css("button[type='submit']");
    this.flashMessage = By.id("flash");
    this.logoutButton = By.css("a[href='/logout']");
  }

  async open() {
    await this.driver.get(this.url);
  }

  async enterUsername(username) {
    const el = await this.driver.findElement(this.usernameInput);
    await el.clear();
    await el.sendKeys(username);
  }

  async enterPassword(password) {
    const el = await this.driver.findElement(this.passwordInput);
    await el.clear();
    await el.sendKeys(password);
  }

  async clickLogin() {
    await this.driver.findElement(this.loginButton).click();
  }

  async login(username, password) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  async getFlashMessage() {
    await this.driver.wait(until.elementLocated(this.flashMessage), 5000);
    return await this.driver.findElement(this.flashMessage).getText();
  }

  async isLoggedIn() {
    try {
      await this.driver.wait(until.elementLocated(this.logoutButton), 5000);
      return true;
    } catch {
      return false;
    }
  }

  async logout() {
    await this.driver.findElement(this.logoutButton).click();
  }
}

module.exports = LoginPage;
