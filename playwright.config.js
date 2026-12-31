const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './ui-tests',
  fullyParallel: true,
  // Someone else hosts the demo store, so keep the load on it low.
  workers: 2,
  // No retries: a test that only passes on the second try should show as a failure.
  retries: 0,
  outputDir: './reports/ui-artifacts',
  reporter: [['list'], ['html', { outputFolder: './reports/ui', open: 'never' }]],
  use: {
    baseURL: 'https://ecommerce-playground.lambdatest.io/',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
