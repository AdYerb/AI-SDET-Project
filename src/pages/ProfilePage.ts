// path: src/pages/ProfilePage.ts
import { Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class ProfilePage extends BasePage {
  /*
Constructor for ProfilePage.
@param page The Playwright page instance.
*/
  constructor(page: Page) {
    super(page);
  }
  /**

Opens the profile page.
*/
  async open(): Promise<void> {
    await this.navigateTo("/profile");
  }
  /**

Updates the user avatar.
@param imagePath The path to the image file.
*/
  async updateAvatar(imagePath: string): Promise<void> {
    await this.page.getByRole("button", { name: "Upload Avatar" }).click();
    await this.page.getByTestId("avatar-input").setInputFiles(imagePath);
  }
  /**

Verifies that the avatar update was successful.
@returns True if success message is visible.
*/
  async verifyUpdateSuccess(): Promise<boolean> {
    return await this.page.getByText("Avatar updated successfully").isVisible();
  }
}
