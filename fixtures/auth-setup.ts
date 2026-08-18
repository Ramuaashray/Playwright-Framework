import { test as setup } from '@playwright/test';
import { LOGIN_URL, USERNAME, PASSWORD } from '../utils/envConfig';
import { LoginPage } from '../pages/LoginPage';

const authFile = 'playwright/.auth/user.json';

setup('login setup', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await page.goto(LOGIN_URL);
  await loginPage.login(USERNAME, PASSWORD);
  await page.context().storageState({ path: authFile });
});