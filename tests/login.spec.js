// Custom test with injected page objects — import from here, not @playwright/test
import { test, expect } from '../src/fixtures/test-fixtures.js';

// Expected error text for locked-out user scenario
import { errorMessages } from '../src/data/constants.js';

// Credentials loaded from JSON test data
import users from '../test-data/users.json' with { type: 'json' };


test.describe('Login', () => {

  test('successful login redirects to inventory', async ({ page, loginPage }) => {

    // Act — navigate via baseURL (playwright.config.js) + login with JSON credentials
    await page.goto('/');
    await loginPage.login(users.standard_user.username, users.standard_user.password);


    // Assert — browser navigates to inventory and page title confirms it
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');

  });


  test('locked out user sees error message', async ({ page, loginPage }) => {

    // Act — navigate via baseURL (playwright.config.js) + login with JSON credentials
    await page.goto('/');
    await loginPage.login(users.locked_out_user.username, users.locked_out_user.password);


    // Assert — error banner is shown with the expected message
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(errorMessages.lockedOut);

  });

});
