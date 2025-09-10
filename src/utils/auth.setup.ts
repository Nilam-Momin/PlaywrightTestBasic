/*
// enhanced auth setup to save login state to a file and reuse it in tests
import { test as setup, expect } from '@playwright/test';
import { testData } from './testData';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {
  await page.goto('/');
  await page.locator('#email').fill(testData.validUser.email);
  await page.locator('#password').fill(testData.validUser.password);
  await page.locator('#submit').click();
  
  await page.waitForURL('contactList');
  
  await page.context().storageState({ path: authFile });
});
*/