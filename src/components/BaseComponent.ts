import { Locator, Page } from '@playwright/test';

/**
 * Base component class for Component Object Model.
 */
export class BaseComponent {
  protected page: Page;
  protected locator: Locator;

  /**
   * Constructor for BaseComponent.
   * @param page The Playwright page instance.
   * @param locator The locator for the component.
   */
  constructor(page: Page, locator: Locator) {
    this.page = page;
    this.locator = locator;
  }

  /**
   * Checks if the component is visible.
   * @returns True if visible.
   */
  async isVisible(): Promise<boolean> {
    return await this.locator.isVisible();
  }

  /**
   * Clicks the component.
   */
  async click(): Promise<void> {
    await this.locator.click();
  }
}