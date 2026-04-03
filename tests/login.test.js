// tests/login.test.js
const { expect } = require("chai");
const { createDriver } = require("../utils/driver");
const LoginPage = require("../pages/LoginPage");

describe("🔐 Login / Authentication Tests", function () {
  this.timeout(30000);
  let driver;
  let loginPage;

  beforeEach(async function () {
    driver = await createDriver(false);
    loginPage = new LoginPage(driver);
    await loginPage.open();
  });

  afterEach(async function () {
    if (driver) await driver.quit();
  });

  it("TC01 - ควร Login สำเร็จด้วย credentials ที่ถูกต้อง", async function () {
    await loginPage.login("tomsmith", "SuperSecretPassword!");
    const isLoggedIn = await loginPage.isLoggedIn();
    expect(isLoggedIn).to.be.true;
    const message = await loginPage.getFlashMessage();
    expect(message).to.include("You logged into a secure area!");
  });

  it("TC02 - ควรแสดง error เมื่อใส่ password ผิด", async function () {
    await loginPage.login("tomsmith", "wrongpassword");
    const message = await loginPage.getFlashMessage();
    expect(message).to.include("Your password is invalid!");
    expect(await loginPage.isLoggedIn()).to.be.false;
  });

  it("TC03 - ควรแสดง error เมื่อใส่ username ผิด", async function () {
    await loginPage.login("wronguser", "SuperSecretPassword!");
    const message = await loginPage.getFlashMessage();
    expect(message).to.include("Your username is invalid!");
  });

  it("TC04 - ควรแสดง error เมื่อไม่กรอกข้อมูล", async function () {
    await loginPage.login("", "");
    const message = await loginPage.getFlashMessage();
    expect(message).to.include("Your username is invalid!");
  });

  it("TC05 - ควร Logout ได้สำเร็จหลัง Login", async function () {
    await loginPage.login("tomsmith", "SuperSecretPassword!");
    expect(await loginPage.isLoggedIn()).to.be.true;
    await loginPage.logout();
    const message = await loginPage.getFlashMessage();
    expect(message).to.include("You logged out of the secure area!");
  });
});
