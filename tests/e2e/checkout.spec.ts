import { test, expect } from "../../src/fixtures/BaseTest";
import { InventoryPage } from "../../src/pages/InventoryPage";
import { CartPage } from "../../src/pages/CartPage";
import { CheckoutPage } from "../../src/pages/CheckoutPage";

test.describe("Checkout Tests", () => {
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ loggedInPage }) => {
    inventoryPage = new InventoryPage(loggedInPage);
    cartPage = new CartPage(loggedInPage);
    checkoutPage = new CheckoutPage(loggedInPage);
  });

  test("should complete checkout successfully", async () => {
    await inventoryPage.addItemToCart("Sauce Labs Backpack");
    await inventoryPage.openCart();
    await cartPage.checkout();
    await checkoutPage.fillCheckoutForm("John", "Doe", "12345");
    await checkoutPage.finishCheckout();
    await expect(checkoutPage.getThankYouMessageLocator()).toBeVisible();
  });

  test("should show error for missing information", async () => {
    await inventoryPage.addItemToCart("Sauce Labs Backpack");
    await inventoryPage.openCart();
    await cartPage.checkout();
    await checkoutPage.clickContinue();
    await expect(checkoutPage.getFirstNameErrorLocator()).toBeVisible();
  });
});
