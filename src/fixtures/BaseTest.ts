import { test as baseTest, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { EnvHelper } from '../utils/envHelper';

// Define fixture types
type Fixtures = {
  loggedInPage: Page;
};

export const test = baseTest.extend<Fixtures>({
  loggedInPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateTo('/');
    await loginPage.login(EnvHelper.getUsername(), EnvHelper.getPassword());
    await use(page);
  },
});

export { expect };