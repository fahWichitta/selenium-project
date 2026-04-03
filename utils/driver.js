// utils/driver.js
const { Builder, By, until } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");

async function createDriver(headless = false) {
  const options = new chrome.Options();
  if (headless) {
    options.addArguments("--headless=new");
  }
  options.addArguments("--no-sandbox");
  options.addArguments("--disable-dev-shm-usage");
  options.addArguments("--window-size=1280,800");

  const driver = await new Builder()
    .forBrowser("chrome")
    .setChromeOptions(options)
    .build();

  await driver.manage().setTimeouts({ implicit: 5000 });
  return driver;
}

async function waitAndFind(driver, locator, timeout = 10000) {
  return await driver.wait(until.elementLocated(locator), timeout);
}

async function waitAndClick(driver, locator, timeout = 10000) {
  const el = await waitAndFind(driver, locator, timeout);
  await driver.wait(until.elementIsVisible(el), timeout);
  await el.click();
  return el;
}

module.exports = { createDriver, waitAndFind, waitAndClick, By, until };
