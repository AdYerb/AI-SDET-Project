import { test, expect } from '../../src/fixtures/BaseTest';
import { InventoryPage } from '../../src/pages/InventoryPage';
import { CartPage } from '../../src/pages/CartPage';

test.describe('Cart Tests', () => {
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ loggedInPage }) => {
    inventoryPage = new InventoryPage(loggedInPage);
    cartPage = new CartPage(loggedInPage);
  });

  test('should display added items in cart', async () => {
    await inventoryPage.addItemToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await expect(cartPage.getCartItemLocator('Sauce Labs Backpack')).toBeVisible();
  });

  test('should remove item from cart', async () => {
    await inventoryPage.addItemToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await cartPage.removeItem('Sauce Labs Backpack');
    await expect(cartPage.getCartItemLocator('Sauce Labs Backpack')).not.toBeVisible();
  });

  test('should proceed to checkout', async () => {
    await inventoryPage.addItemToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await cartPage.checkout();
    const url = cartPage.getCurrentUrl();
    expect(url).toContain('/checkout-step-one');
  });
});