import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright config for the Forest companion E2E test.
 *
 * The test loads the extension into a persistent Chrome context
 * (so the service worker survives) and navigates to a fixture page
 * served on localhost by tests/e2e/server.mjs. The companion is
 * injected by the content script; the test triggers a synthetic
 * reveal and asserts that the line is visible.
 */
export default defineConfig({
  testDir: './tests/e2e',
  testIgnore: ['**/server.mjs', '**/fixture.html'],
  fullyParallel: false,
  workers: 1,
  reporter: [['list']],
  use: {
    trace: 'on-first-retry',
  },
  webServer: {
    command: 'node tests/e2e/server.mjs',
    url: 'http://localhost:4733/fixture.html',
    reuseExistingServer: !process.env.CI,
    timeout: 10_000,
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
  ],
});
