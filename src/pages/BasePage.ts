import { Page } from "@playwright/test";

/**
 * Base page class for Page Object Model.
 */
export class BasePage {
  protected page: Page;

  /**
   * Constructor for BasePage.
   * @param page The Playwright page instance.
   */
  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigates to a URL.
   * @param url The URL to navigate to.
   */
  async navigateTo(url: string): Promise<void> {
    await this.page.goto(url);
  }

  /**
   * Gets the page title.
   * @returns The page title.
   */
  async getTitle(): Promise<string> {
    return await this.page.title();
  }

  /**
   * Gets the current page URL.
   * @returns The current URL as a string.
   */
  getCurrentUrl(): string {
    return this.page.url();
  }
}
