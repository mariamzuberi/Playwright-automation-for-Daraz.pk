const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { SearchResultsPage } = require('../pages/SearchResultsPage');
const { ProductPage } = require('../pages/ProductPage');

test('homepage loads', async ({ page }) => {
  const home = new HomePage(page);
  await home.open();
  await expect(page).toHaveTitle(/daraz/i);
  await expect(home.searchBox).toBeVisible();
});

test('search, filter and open a product', async ({ page }) => {
  const home = new HomePage(page);
  const results = new SearchResultsPage(page);
  const product = new ProductPage(page);

  await test.step('search for electronics', async () => {
    await home.open();
    await home.search('electronics');
    await expect(page).toHaveURL(/q=electronics/i);
    await results.waitForResults();
  });

  await test.step('apply brand filter', async () => {
    const brand = await results.applyFirstBrand();
    test.info().annotations.push({ type: 'brand', description: brand });
  });

  await test.step('apply price filter 500-5000', async () => {
    await results.applyPriceRange(500, 5000);
    // poll: old cards can stay on screen while new ones load
    await expect
      .poll(async () => {
        const prices = await results.getPrices();
        return prices.length > 0 && prices.every((p) => p >= 500 && p <= 5000);
      })
      .toBe(true);
  });

  await test.step('validate product count', async () => {
    expect(await results.getProductCount()).toBeGreaterThan(0);
  });

  await test.step('open product details page', async () => {
    await results.openFirstProduct();
    await expect(page).toHaveURL(/\/products\//);
    await expect(product.title).toBeVisible();
  });

  await test.step('check free shipping', async () => {
    const available = await product.hasFreeShipping();
    test.info().annotations.push({
      type: 'free shipping',
      description: available ? 'available' : 'not available for this product',
    });
    if (available) {
      await expect(product.freeShipping.first()).toBeVisible();
    }
  });
});
