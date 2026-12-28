class ProductPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.title = page.locator('.pdp-mod-product-badge-title, h1').first();
    // Daraz usually says "Free Delivery"; the assignment says "Free Shipping"
    this.freeShipping = page.getByText(/free\s+(shipping|delivery)/i).filter({ visible: true });
  }

  async hasFreeShipping() {
    // Delivery info loads after the title, so give it a few seconds
    try {
      await this.freeShipping.first().waitFor({ state: 'visible', timeout: 8_000 });
      return true;
    } catch (error) {
      if (error.name !== 'TimeoutError') throw error;
      return false;
    }
  }
}

module.exports = { ProductPage };
