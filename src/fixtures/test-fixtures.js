// Extend Playwright's base test runner with custom fixtures
import { test as base, expect } from '@playwright/test';

// Page Object injected into tests as the loginPage fixture
import { LoginPage } from '../pages/LoginPage.js';


export const test = base.extend({

  /**
   * Provides a LoginPage instance bound to the current browser page.
   * Usage in specs: async ({ loginPage }) => { ... }
   */
  loginPage: async ({ page }, use) => {

    await use(new LoginPage(page));

  },

});


// Re-export expect so specs import both from this file
export { expect };
