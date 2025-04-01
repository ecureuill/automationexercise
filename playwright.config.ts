import { defineConfig } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';
import path from 'path';

export const STORAGE_STATE = path.join(__dirname, 'playwright/.auth/user.json');

const testDir = defineBddConfig({
  paths: ['tests/features/*.feature'],
  require: ['tests/steps/**/*.ts'],
  outputDir: '.features-gen',
  featuresRoot: 'tests/features'
});

export default defineConfig({
  testDir,
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    baseURL: 'https://www.automationexercise.com',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on',
  },
  projects: [
    {
      name: 'setup',
      testMatch: '**/*.setup.ts'
    },
    {
      name: 'e2e authenticated',
      grep: /@authenticated/,
      use: { 
        browserName: 'firefox',
        storageState: STORAGE_STATE, 
      },
      dependencies: ['setup']
    },
    {
      name: 'e2e non-authenticated',
      grepInvert: /@authenticated/,
      use: { browserName: 'firefox' },
    },
    {
      name: 'ui authenticated',
      grep: /@authenticated/,
      use: { 
        browserName: 'firefox',
        storageState: STORAGE_STATE, 
      },
      dependencies: ['setup']
    },
    {
      name: 'ui non-authenticated',
      grepInvert: /@authenticated/,
      use: { browserName: 'firefox' },
    },
  ],

});