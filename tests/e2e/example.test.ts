import { test, expect } from '../../src/fixtures/BaseTest.js';
import { BasePage } from '../../src/pages/BasePage.js';

test.describe('Home Page Tests', () => {
  test('should load home page', async ({ page }) => {
    const basePage = new BasePage(page);
    await basePage.navigateTo('/');
    await expect(page).toHaveTitle('Swag Labs');
  });
});