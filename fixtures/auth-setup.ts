import { test as setup } from '@playwright/test';
import { expect } from '@playwright/test';
import { LOGIN_URL, USERNAME, PASSWORD } from '../utils/envConfig';
import { LoginPage } from '../pages/LoginPage';

const authFile = 'playwright/.auth/user.json';

setup('login setup', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await page.goto(LOGIN_URL);
  await loginPage.login(USERNAME, PASSWORD);
  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.locator('.app_logo')).toBeVisible();
  await page.context().storageState({ path: authFile });
});