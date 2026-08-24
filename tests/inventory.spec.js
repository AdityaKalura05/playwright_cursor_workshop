import { test, expect } from '../src/fixtures/index.js';
import { products, sortOptions } from '../src/data/constants.js';

test.describe('Inventory', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    await expect(authenticatedPage.locator('[data-test="title"]')).toHaveText('Products');
  });

  test('displays all products', async ({ inventoryPage }) => {
    await expect(inventoryPage.inventoryItems).toHaveCount(6);
  });

  test('add product to cart updates badge', async ({ inventoryPage }) => {
    await inventoryPage.addProductToCart(products.backpack);

    await expect(inventoryPage.header.cartBadge).toHaveText('1');
  });

  test('remove product from cart clears badge', async ({ inventoryPage }) => {
    await inventoryPage.addProductToCart(products.backpack);
    await inventoryPage.removeProductFromCart(products.backpack);

    await expect(inventoryPage.header.cartBadge).toBeHidden();
  });

  test('sort products by name A to Z', async ({ inventoryPage }) => {
    await inventoryPage.sortBy(sortOptions.nameAsc);

    const names = await inventoryPage.getProductNames();
    const sorted = [...names].sort();
    expect(names).toEqual(sorted);
  });

  test('sort products by price low to high', async ({ inventoryPage }) => {
    await inventoryPage.sortBy(sortOptions.priceLowHigh);

    const prices = await inventoryPage.getProductPrices();
    const numericPrices = prices.map((p) => parseFloat(p.replace('$', '')));
    const sorted = [...numericPrices].sort((a, b) => a - b);
    expect(numericPrices).toEqual(sorted);
  });

  test('open product detail page', async ({ inventoryPage, productDetailPage }) => {
    await inventoryPage.openProductDetails(products.backpack);

    await expect(productDetailPage.productName).toHaveText(products.backpack);
    await expect(productDetailPage.addToCartButton).toBeVisible();
  });
});
