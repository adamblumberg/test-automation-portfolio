import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  fullyParallel: true,
  workers: 2,
  // No retries: a test that only passes on the second try should show as a failure.
  retries: 0,
  // Stops a leftover test.only from quietly skipping everything else in the pipeline.
  forbidOnly: !!process.env.CI,
  outputDir: './reports/ui-artifacts',
  reporter: [['list'], ['html', { outputFolder: './reports/ui', open: 'never' }]],
  use: {
    ...devices['Desktop Chrome'],
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'planka-setup',
      testDir: './tests',
      testMatch: 'planka.setup.ts',
      use: { baseURL: 'http://localhost:3000' },
    },
    {
      name: 'planka',
      testDir: './tests',
      dependencies: ['planka-setup'],
      use: { baseURL: 'http://localhost:3000' },
    },
    {
      // Older checks against a public store that someone else runs. Not part of the pipeline.
      name: 'store',
      testDir: './ui-tests',
      use: { baseURL: 'https://ecommerce-playground.lambdatest.io/' },
    },
  ],
});
