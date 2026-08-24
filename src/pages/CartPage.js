import { BasePage } from './BasePage.js';
import { routes } from '../data/constants.js';

export class CartPage extends BasePage {
  constructor(page) {
    super(page);
    this.title = page.locator('[data-test="title"]');
    this.cartList = page.locator('[data-test="cart-list"]');
    this.cartItems = page.locator('[data-test="inventory-item"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
  }

  async goto() {
    await super.goto(routes.cart);
    await this.waitForPageLoad();
  }

  /**
   * @param {string} productName
   */
  getCartItem(productName) {
    return this.page.locator('[data-test="inventory-item"]', {
      has: this.page.locator('[data-test="inventory-item-name"]', { hasText: productName }),
    });
  }

  /**
   * @param {string} productName
   */
  async removeItem(productName) {
    await this.getCartItem(productName).locator('button').click();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }

  /**
   * @returns {Promise<number>}
   */
  async getItemCount() {
    return this.cartItems.count();
  }
}
