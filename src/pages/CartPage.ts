import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Cart page object model.
 */
export class CartPage extends BasePage {
  /**
   * Constructor for CartPage.
   * @param page The Playwright page instance.
   */
  constructor(page: Page) {
    super(page);
  }

  /**
   * Gets the list of cart item names.
   * @returns Array of item names.
   */
  async getCartItems(): Promise<string[]> {
    const items = await this.page.locator('.cart_item .inventory_item_name').allTextContents();
    return items;
  }

  /**
   * Returns cart item locator by name.
   * @param itemName The name of the item.
   */
  getCartItemLocator(itemName: string) {
    return this.page.locator('.cart_item').filter({ hasText: itemName });
  }

  /**
   * Removes an item from the cart by name.
   * @param itemName The name of the item.
   */
  async removeItem(itemName: string): Promise<void> {
    await this.getCartItemLocator(itemName).getByRole('button', { name: 'Remove' }).click();
  }

  /**
   * Proceeds to checkout.
   */
  async checkout(): Promise<void> {
    await this.page.getByRole('button', { name: 'Checkout' }).click();
  }
}