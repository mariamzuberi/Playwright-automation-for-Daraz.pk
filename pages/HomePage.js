class HomePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.searchBox = page.locator('input#q');
  }

  async open() {
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
  }

  async search(keyword) {
    await this.searchBox.fill(keyword);
    await this.searchBox.press('Enter');
  }
}

module.exports = { HomePage };
