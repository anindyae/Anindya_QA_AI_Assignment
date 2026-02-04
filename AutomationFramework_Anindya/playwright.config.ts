import { defineConfig, devices } from '@playwright/test';
import testData from './test-data/testData.json';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 5000 },
  retries: 0,
  reporter: [
    ['html', { open: 'never', outputFolder: 'reports/html' }],
    ['json', { outputFile: 'reports/json/report.json' }]
  ],
  use: {
    baseURL: process.env.BASE_URL || testData.baseUrl,
    headless: process.env.HEADLESS !== 'false',
    screenshot: 'only-on-failure',
    actionTimeout: 10000,
    trace: 'retain-on-failure'
  },
    projects: [
      { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
      { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
      { name: 'edge', use: { channel: 'msedge', ...devices['Desktop Chrome'] } }
    ],
  workers: process.env.CI ? 1 : 3
});
