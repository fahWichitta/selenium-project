// pages/SearchPage.js
const { By } = require("selenium-webdriver");

class SearchPage {
  constructor(driver) {
    this.driver = driver;
    this.url = "https://the-internet.herokuapp.com/tables";
  }

  async open() {
    await this.driver.get(this.url);
  }

  async searchByLastName(lastName) {
    const rows = await this.driver.findElements(By.css("#table1 tbody tr"));
    for (const row of rows) {
      const cells = await row.findElements(By.css("td"));
      if (cells.length > 0) {
        const lastNameCell = await cells[0].getText();
        if (lastNameCell.toLowerCase() === lastName.toLowerCase()) {
          return {
            lastName: await cells[0].getText(),
            firstName: await cells[1].getText(),
            email: await cells[2].getText(),
            due: await cells[3].getText(),
            webSite: await cells[4].getText(),
          };
        }
      }
    }
    return null;
  }

  async getAllRows() {
    const rows = await this.driver.findElements(By.css("#table1 tbody tr"));
    const results = [];
    for (const row of rows) {
      const cells = await row.findElements(By.css("td"));
      if (cells.length >= 5) {
        results.push({
          lastName: await cells[0].getText(),
          firstName: await cells[1].getText(),
          email: await cells[2].getText(),
          due: await cells[3].getText(),
        });
      }
    }
    return results;
  }

  async filterRows(keyword) {
    const all = await this.getAllRows();
    return all.filter((row) =>
      Object.values(row).some((val) =>
        val.toLowerCase().includes(keyword.toLowerCase())
      )
    );
  }
}

module.exports = SearchPage;
