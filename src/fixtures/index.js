import { test as baseTest } from './test-fixtures.js';

import { InventoryPage } from '../pages/InventoryPage.js';
import { ProductDetailPage } from '../pages/ProductDetailPage.js';
import { CartPage } from '../pages/CartPage.js';
import { CheckoutPage } from '../pages/CheckoutPage.js';

import { MenuComponent } from '../components/MenuComponent.js';
import { users } from '../data/users.js';


export const test = baseTest.extend({

  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },

  productDetailPage: async ({ page }, use) => {
    await use(new ProductDetailPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },

  menu: async ({ page }, use) => {
    await use(new MenuComponent(page));
  },

  /** Logs in as standard_user and lands on the inventory page. */
  authenticatedPage: async ({ page, loginPage }, use) => {

    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);

    await page.waitForURL('**/inventory.html');
    await use(page);

  },

});


export { expect } from './test-fixtures.js';
