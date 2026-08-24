import { test, expect } from '../src/fixtures/index.js';
import { products } from '../src/data/constants.js';

test.describe('Cart', () => {
  test.beforeEach(async ({ authenticatedPage, inventoryPage }) => {
    await inventoryPage.addProductToCart(products.backpack);
    await inventoryPage.addProductToCart(products.bikeLight);
  });

  test('cart shows added items', async ({ inventoryPage }) => {
    await inventoryPage.header.openCart();

    await expect(inventoryPage.page.locator('[data-test="title"]')).toHaveText('Your Cart');
    await expect(inventoryPage.page.locator('[data-test="inventory-item"]')).toHaveCount(2);
  });

  test('remove item from cart', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.header.openCart();
    await cartPage.removeItem(products.backpack);

    await expect(cartPage.cartItems).toHaveCount(1);
    await expect(inventoryPage.header.cartBadge).toHaveText('1');
  });

  test('continue shopping returns to inventory', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.header.openCart();
    await cartPage.continueShopping();

    await expect(inventoryPage.title).toHaveText('Products');
  });

  test('proceed to checkout navigates to step one', async ({ inventoryPage, page }) => {
    await inventoryPage.header.openCart();
    await inventoryPage.page.locator('[data-test="checkout"]').click();

    await expect(page).toHaveURL(/checkout-step-one\.html/);
  });
});
