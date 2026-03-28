import { Page } from "@playwright/test";
import { BasePage } from "./BasePage";

/**
 * Checkout page object model.
 */
export class CheckoutPage extends BasePage {
  /**
   * Constructor for CheckoutPage.
   * @param page The Playwright page instance.
   */
  constructor(page: Page) {
    super(page);
  }

  /**
   * Returns thank you message locator.
   */
  getThankYouMessageLocator() {
    return this.page.getByText('Thank you for your order!');
  }

  /**
   * Returns first name error locator.
   */
  getFirstNameErrorLocator() {
    return this.page.getByText('Error: First Name is required');
  }

  /**
   * Fills the checkout form.
   * @param firstName First name.
   * @param lastName Last name.
   * @param zipCode Zip code.
   */
  async fillCheckoutForm(
    firstName: string,
    lastName: string,
    zipCode: string,
  ): Promise<void> {
    await this.page.getByPlaceholder("First Name").fill(firstName);
    await this.page.getByPlaceholder("Last Name").fill(lastName);
    await this.page.getByPlaceholder("Zip/Postal Code").fill(zipCode);
    await this.page.getByRole("button", { name: "Continue" }).click();
  }

  /**
   * Clicks the continue button.
   */
  async clickContinue(): Promise<void> {
    await this.page.getByRole('button', { name: 'Continue' }).click();
  }

  /**
   * Completes the checkout.
   */
  async finishCheckout(): Promise<void> {
    await this.page.getByRole("button", { name: "Finish" }).click();
  }
}
