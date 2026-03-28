import { test, expect } from "../../src/fixtures/BaseTest";
import { LoginPage } from "../../src/pages/LoginPage";

test.describe("Login Tests", () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    loginPage.navigateTo('/');
  });

  test("should login successfully with valid credentials", async () => {
    await loginPage.login("standard_user", "secret_sauce");
    await expect(loginPage.getInventoryListLocator()).toBeVisible();
  });

  test("should fail login with invalid credentials", async () => {
    await loginPage.login("invalid_user", "wrong_password");
    await expect(loginPage.getLoginErrorLocator()).toBeVisible();
  });
});
