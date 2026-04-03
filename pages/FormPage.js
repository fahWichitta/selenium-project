// pages/FormPage.js
const { By, until } = require("selenium-webdriver");

class FormPage {
  constructor(driver) {
    this.driver = driver;
    this.inputsUrl = "https://the-internet.herokuapp.com/inputs";
    this.dropdownUrl = "https://the-internet.herokuapp.com/dropdown";
  }

  async openInputs() {
    await this.driver.get(this.inputsUrl);
  }

  async enterNumber(value) {
    const input = await this.driver.findElement(By.css("input[type='number']"));
    await input.clear();
    await input.sendKeys(String(value));
    return input;
  }

  async getInputValue() {
    const input = await this.driver.findElement(By.css("input[type='number']"));
    return await input.getAttribute("value");
  }

  async openDropdown() {
    await this.driver.get(this.dropdownUrl);
  }

  async selectOption(visibleText) {
    const { Select } = require("selenium-webdriver/lib/select");
    const selectEl = await this.driver.findElement(By.id("dropdown"));
    const select = new Select(selectEl);
    await select.selectByVisibleText(visibleText);
  }

  async getSelectedOption() {
    const { Select } = require("selenium-webdriver/lib/select");
    const selectEl = await this.driver.findElement(By.id("dropdown"));
    const select = new Select(selectEl);
    const option = await select.getFirstSelectedOption();
    return await option.getText();
  }
}

module.exports = FormPage;
