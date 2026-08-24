// Import shared base class (navigation, header, page load helpers)
import { BasePage } from './BasePage.js';

// Import centralized route paths — avoids hardcoding URLs
import { routes } from '../data/constants.js';


// Page Object for the Sauce Demo login screen
export class LoginPage extends BasePage {

  /**
   * @param {import('@playwright/test').Page} page - Playwright browser tab instance
   */
  constructor(page) {

    // Initialize BasePage (sets this.page and this.header)
    super(page);


    // Locators for login form elements (matched to live site DOM ids)
    this.usernameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login-button');

    // Error banner shown on failed login (e.g. locked-out user)
    this.errorMessage = page.locator('[data-test="error"]');

  }


  /** Navigate to the login page and wait until DOM is ready */
  async goto() {

    await super.goto(routes.login);
    await this.waitForPageLoad();

  }


  /**
   * Fill credentials and submit the login form
   * @param {string} username
   * @param {string} password
   */
  async login(username, password) {

    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);

    await this.loginButton.click();

  }

}
