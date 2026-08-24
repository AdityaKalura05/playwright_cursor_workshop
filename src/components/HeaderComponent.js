export class HeaderComponent {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.menuButton = page.locator('#react-burger-menu-btn');
  }

  async openCart() {
    await this.cartLink.click();
  }

  /**
   * @returns {Promise<string|null>}
   */
  async getCartCount() {
    if (await this.cartBadge.isVisible()) {
      return this.cartBadge.textContent();
    }
    return null;
  }
}
