const { expect } = require('@playwright/test');
const { parsePrice } = require('../utils/price');

class SearchResultsPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.productCards = page.locator('[data-qa-locator="product-item"]');
    // The smallest block that has both the "Brand" heading and checkboxes
    this.brandSection = page
      .locator('div')
      .filter({ has: page.getByText('Brand', { exact: true }) })
      .filter({ has: page.locator('label') })
      .last();
    this.minPrice = page.getByPlaceholder('Min');
    this.maxPrice = page.getByPlaceholder('Max');
    // The Go button is the first button after the Max box
    this.priceButton = this.maxPrice.locator('xpath=following::button[1]');
  }

  async waitForResults() {
    await expect(this.productCards.first()).toBeVisible();
  }

  /** Ticks the first brand in the filter panel and returns its name. */
  async applyFirstBrand() {
    const brand = this.brandSection.locator('label').first();
    const name = (await brand.innerText()).trim();
    const oldUrl = this.page.url();
    await brand.click();
    await expect(this.page).not.toHaveURL(oldUrl);
    await this.waitForResults();
    return name;
  }

  async applyPriceRange(min, max) {
    await this.minPrice.fill(String(min));
    await this.maxPrice.fill(String(max));
    await this.priceButton.click();
    await expect(this.page).toHaveURL(new RegExp(`price=${min}-${max}`));
    await this.waitForResults();
  }

  async getProductCount() {
    await this.waitForResults();
    return this.productCards.count();
  }

  async getPrices() {
    const texts = await this.productCards.allInnerTexts();
    return texts.map(parsePrice).filter((price) => price !== null);
  }

  async openFirstProduct() {
    const link = this.productCards.first().locator('a').first();
    // Stay in the same tab even if the link wants a new one
    await link.evaluate((a) => a.removeAttribute('target'));
    await link.click();
  }
}

module.exports = { SearchResultsPage };
