// tests/form.test.js
const { expect } = require("chai");
const { createDriver, By } = require("../utils/driver");
const FormPage = require("../pages/FormPage");

describe("📝 Form Input Tests", function () {
  this.timeout(30000);
  let driver;
  let formPage;

  beforeEach(async function () {
    driver = await createDriver(false);
    formPage = new FormPage(driver);
  });

  afterEach(async function () {
    if (driver) await driver.quit();
  });

  it("TC01 - ควรกรอกตัวเลขลงใน input ได้", async function () {
    await formPage.openInputs();
    await formPage.enterNumber(42);
    const value = await formPage.getInputValue();
    expect(value).to.equal("42");
  });

  it("TC02 - ควรกรอกตัวเลขทศนิยมได้", async function () {
    await formPage.openInputs();
    await formPage.enterNumber(3.14);
    const value = await formPage.getInputValue();
    expect(parseFloat(value)).to.be.closeTo(3.14, 0.001);
  });

  it("TC03 - ควรแสดงค่าว่างเมื่อ clear input", async function () {
    await formPage.openInputs();
    await formPage.enterNumber(100);
    const input = await driver.findElement(By.css("input[type='number']"));
    await input.clear();
    const value = await formPage.getInputValue();
    expect(value).to.equal("");
  });

  it("TC04 - ควรเลือก Option 1 จาก Dropdown ได้", async function () {
    await formPage.openDropdown();
    await formPage.selectOption("Option 1");
    const selected = await formPage.getSelectedOption();
    expect(selected).to.equal("Option 1");
  });

  it("TC05 - ควรเลือก Option 2 จาก Dropdown ได้", async function () {
    await formPage.openDropdown();
    await formPage.selectOption("Option 2");
    const selected = await formPage.getSelectedOption();
    expect(selected).to.equal("Option 2");
  });

  it("TC06 - ควรเปลี่ยน option ได้หลายครั้ง", async function () {
    await formPage.openDropdown();
    await formPage.selectOption("Option 1");
    expect(await formPage.getSelectedOption()).to.equal("Option 1");
    await formPage.selectOption("Option 2");
    expect(await formPage.getSelectedOption()).to.equal("Option 2");
  });
});
