// tests/search.test.js
const { expect } = require("chai");
const { createDriver } = require("../utils/driver");
const SearchPage = require("../pages/SearchPage");

describe("🔍 Search / Filter Tests", function () {
  this.timeout(30000);
  let driver;
  let searchPage;

  beforeEach(async function () {
    driver = await createDriver(false);
    searchPage = new SearchPage(driver);
    await searchPage.open();
  });

  afterEach(async function () {
    if (driver) await driver.quit();
  });

  it("TC01 - ควรโหลดข้อมูลในตารางได้", async function () {
    const rows = await searchPage.getAllRows();
    expect(rows).to.be.an("array");
    expect(rows.length).to.be.greaterThan(0);
  });

  it("TC02 - ควรค้นหาด้วย Last Name พบผลลัพธ์", async function () {
    const result = await searchPage.searchByLastName("Smith");
    expect(result).to.not.be.null;
    expect(result.lastName).to.equal("Smith");
    expect(result.firstName).to.be.a("string").and.not.empty;
  });

  it("TC03 - ควรคืนค่า null เมื่อค้นหาชื่อที่ไม่มี", async function () {
    const result = await searchPage.searchByLastName("ชื่อที่ไม่มี");
    expect(result).to.be.null;
  });

  it("TC04 - ควรกรองข้อมูลด้วยคีย์เวิร์ดและพบผลลัพธ์", async function () {
    const results = await searchPage.filterRows("smith");
    expect(results).to.be.an("array");
    expect(results.length).to.be.greaterThan(0);
    results.forEach((row) => {
      const combined = Object.values(row).join(" ").toLowerCase();
      expect(combined).to.include("smith");
    });
  });

  it("TC05 - ควรคืน array ว่างเมื่อคีย์เวิร์ดไม่ตรง", async function () {
    const results = await searchPage.filterRows("ZZZNOMATCH999");
    expect(results).to.be.an("array").with.lengthOf(0);
  });

  it("TC06 - ควรดึงข้อมูลครบถ้วนทุก field", async function () {
    const rows = await searchPage.getAllRows();
    rows.forEach((row) => {
      expect(row).to.have.all.keys("lastName", "firstName", "email", "due");
    });
  });
});
