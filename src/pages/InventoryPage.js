import { BasePage } from './BasePage.js';
import { routes } from '../data/constants.js';

export class InventoryPage extends BasePage {
  constructor(page) {
    super(page);
    this.title = page.locator('[data-test="title"]');
    this.inventoryList = page.locator('[data-test="inventory-list"]');
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
  }

  async goto() {
    await super.goto(routes.inventory);
    await this.waitForPageLoad();
  }

  /**
   * @param {string} productName
   */
  getProductItem(productName) {
    return this.page.locator('[data-test="inventory-item"]', {
      has: this.page.locator('[data-test="inventory-item-name"]', { hasText: productName }),
    });
  }

  /**
   * @param {string} productName
   */
  async addProductToCart(productName) {
    const item = this.getProductItem(productName);
    await item.locator('button').click();
  }

  /**
   * @param {string} productName
   */
  async removeProductFromCart(productName) {
    const item = this.getProductItem(productName);
    await item.locator('button').click();
  }

  /**
   * @param {string} productName
   */
  async openProductDetails(productName) {
    await this.getProductItem(productName)
      .locator('[data-test="inventory-item-name"]')
      .click();
  }

  /**
   * @param {string} sortValue - az | za | lohi | hilo
   */
  async sortBy(sortValue) {
    await this.sortDropdown.selectOption(sortValue);
  }

  /**
   * @returns {Promise<string[]>}
   */
  async getProductNames() {
    return this.page.locator('[data-test="inventory-item-name"]').allTextContents();
  }

  /**
   * @returns {Promise<string[]>}
   */
  async getProductPrices() {
    return this.page.locator('[data-test="inventory-item-price"]').allTextContents();
  }
}
