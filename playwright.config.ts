import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';
import * as path from 'path';


//Load .env only for local runs
dotenv.config({path:path.resolve(__dirname,'.env')});


export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
    reporter: 'html',
  // reporter: [
  //   ['html'],
  //   ['allure-playwright'],
  // ],
  use: {
    baseURL: process.env.BASE_URL,
    trace: 'on-first-retry',
    screenshot: "only-on-failure",
    video:"retain-on-failure",
    actionTimeout : 15_000,
    navigationTimeout: 30_000,
    
  },
  projects: [
    //Login test -no auth state needed
    {
      name:'login',
      testMatch: 'login.spec.ts,',
      use: {...devices['Desktop Chrome']},

    },
    {
      name: 'setup',
      testDir: './fixtures',
      testMatch: /auth-setup\.ts$/,
    },
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },
    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },
    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
  
    },
  ],
});
