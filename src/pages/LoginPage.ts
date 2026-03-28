import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Login page object model.
 */
export class LoginPage extends BasePage {
  /**
   * Constructor for LoginPage.
   * @param page The Playwright page instance.
   */
  constructor(page: Page) {
    super(page);
  }

  /**
   * Returns the inventory list locator.
   */
  getInventoryListLocator() {
    return this.page.locator('.inventory_list');
  }

  /**
   * Returns the login error locator.
   */
  getLoginErrorLocator() {
    return this.page.getByText('Epic sadface: Username and password do not match');
  }

  /**
   * Logs in with username and password.
   * @param username The user username.
   * @param password The user password.
   */
  async login(username: string, password: string): Promise<void> {
    await this.page.getByPlaceholder('Username').fill(username);
    await this.page.getByPlaceholder('Password').fill(password);
    await this.page.getByRole('button', { name: 'Login' }).click();
  }
}
