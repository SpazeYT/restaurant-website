import { defineConfig, devices } from '@playwright/test';

/**
 * Restaurant Website — Playwright configuration.
 *
 * Projects:
 *  - chromium (desktop, 1280x800): functional specs
 *  - chrome-mobile (Chromium emulating iPhone 13, isMobile + hasTouch): functional specs
 *  - safari-mobile (WebKit emulating iPhone 13): functional specs
 *  - viewport-320 … viewport-1440 (Chromium, 10-width responsive matrix): visual specs
 */

const responsiveWidths = [320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1440] as const;

const functionalMatch = 'functional/**/*.spec.ts';
const visualMatch = 'visual/**/*.spec.ts';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [['list'], ['html', { open: 'never', outputFolder: 'playwright-report' }]],
  outputDir: 'test-results',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'retain-on-failure',
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
  },
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: true,
    timeout: 240_000,
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 } },
      testMatch: functionalMatch,
    },
    {
      name: 'chrome-mobile',
      use: {
        ...devices['iPhone 13'],
        browserName: 'chromium',
        viewport: devices['iPhone 13'].viewport,
      },
      testMatch: functionalMatch,
    },
    {
      name: 'safari-mobile',
      use: {
        ...devices['iPhone 13'],
        browserName: 'webkit',
        viewport: devices['iPhone 13'].viewport,
      },
      testMatch: functionalMatch,
    },
    ...responsiveWidths.map((width) => ({
      name: `viewport-${width}`,
      use: {
        browserName: 'chromium' as const,
        viewport: { width, height: width < 700 ? 740 : 800 },
        isMobile: width < 700,
        hasTouch: width < 700,
      },
      testMatch: visualMatch,
    })),
  ],
});