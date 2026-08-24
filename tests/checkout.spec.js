import { test, expect } from '../src/fixtures/index.js';
import { products, checkoutInfo, errorMessages } from '../src/data/constants.js';

test.describe('Checkout', () => {
  test.beforeEach(async ({ authenticatedPage, inventoryPage }) => {
    await inventoryPage.addProductToCart(products.backpack);
    await inventoryPage.header.openCart();
    await inventoryPage.page.locator('[data-test="checkout"]').click();
  });

  test('complete checkout flow', async ({ checkoutPage, page }) => {
    await checkoutPage.fillShippingInfo(checkoutInfo);
    await checkoutPage.continueToOverview();

    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await expect(checkoutPage.cartItems).toHaveCount(1);

    await checkoutPage.finishOrder();

    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });

  test('missing required fields show error', async ({ checkoutPage }) => {
    await checkoutPage.continueToOverview();

    await expect(checkoutPage.errorMessage).toBeVisible();
    await expect(checkoutPage.errorMessage).toContainText(errorMessages.requiredFields);
  });

  test('cancel checkout returns to cart', async ({ checkoutPage, page }) => {
    await checkoutPage.cancelButton.click();

    await expect(page).toHaveURL(/cart\.html/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Your Cart');
  });
});
