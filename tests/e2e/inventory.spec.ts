import { test, expect } from '../../src/fixtures/BaseTest.js';
import { InventoryPage } from '../../src/pages/InventoryPage.js';

test.describe('Inventory Tests', () => {
  let inventoryPage: InventoryPage;

  test.beforeEach(async ({ loggedInPage }) => {
    inventoryPage = new InventoryPage(loggedInPage);
  });

  test('should add item to cart', async () => {
    await inventoryPage.addItemToCart('Sauce Labs Backpack');
    await expect(inventoryPage.getItemByName('Sauce Labs Backpack')).toBeVisible();
    await expect(inventoryPage.getCartBadge()).toHaveText('1');
  });

  test('should remove item from cart', async () => {
    await inventoryPage.addItemToCart('Sauce Labs Backpack');
    await inventoryPage.removeItemFromCart('Sauce Labs Backpack');
    await expect(inventoryPage.getRemoveButton('Sauce Labs Backpack')).not.toBeVisible();
    await expect(inventoryPage.getCartBadge()).not.toBeVisible();
  });

  test('should add multiple items to cart', async () => {
    await inventoryPage.addItemToCart('Sauce Labs Backpack');
    await inventoryPage.addItemToCart('Sauce Labs Bike Light');
    await expect(inventoryPage.getCartBadge()).toHaveText('2');
  });
});