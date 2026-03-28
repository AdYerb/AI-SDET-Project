import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Inventory page object model.
 */
export class InventoryPage extends BasePage {
  /**
   * Constructor for InventoryPage.
   * @param page The Playwright page instance.
   */
  constructor(page: Page) {
    super(page);
  }

  /**
   * Gets the cart badge count.
   * @returns The number of items in cart.
   */
  async getCartBadgeCount(): Promise<number> {
    const badge = this.page.locator('.shopping_cart_badge');
    if (await badge.isVisible()) {
      return parseInt(await badge.textContent() || '0');
    }
    return 0;
  }

  /**
   * Returns the cart badge element.
   */
  getCartBadge() {
    return this.page.locator('.shopping_cart_badge');
  }

  /**
   * Gets inventory item element by name.
   * @param itemName Name of the item.
   */
  getItemByName(itemName: string) {
    return this.page.locator('.inventory_item').filter({ hasText: itemName });
  }

  /**
   * Gets the remove button element for an item.
   * @param itemName Name of the item.
   */
  getRemoveButton(itemName: string) {
    return this.getItemByName(itemName).getByRole('button', { name: 'Remove' });
  }

  /**
   * Adds an item to the cart by name.
   * @param itemName The name of the item.
   */
  async addItemToCart(itemName: string): Promise<void> {
    await this.page.locator('.inventory_item').filter({ hasText: itemName }).getByRole('button', { name: 'Add to cart' }).click();
  }

  /**
   * Removes an item from the cart by name.
   * @param itemName The name of the item.
   */
  async removeItemFromCart(itemName: string): Promise<void> {
    await this.page.locator('.inventory_item').filter({ hasText: itemName }).getByRole('button', { name: 'Remove' }).click();
  }

  /**
   * Opens the cart.
   */
  async openCart(): Promise<void> {
    await this.page.locator('.shopping_cart_link').click();
  }
}