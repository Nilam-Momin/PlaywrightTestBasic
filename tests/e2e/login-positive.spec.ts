import { test, expect } from '../../src/utils/hooks';
import { testData } from '../../src/utils/testData';

test.describe('Login Tests', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });

    test('Login with valid credentials', async ({ page, loginPage }) => {
        await loginPage.login(testData.validUser.email, testData.validUser.password);
        
        await expect(page).toHaveURL('contactList');
    });

    test('Login with invalid credentials', async ({ loginPage }) => {
        await loginPage.login(testData.invalidUser.email, testData.invalidUser.password);
        
       // await expect(loginPage.isErrorMessageVisible()).resolves.toBe(true);
        await loginPage.isErrorMessageVisible();
        
        const errorText = await loginPage.getErrorMessage();
        await expect(errorText).toBe('Incorrect username or password');
    });
});