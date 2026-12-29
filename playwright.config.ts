import { defineConfig } from '@playwright/test';

const PORT = 4173;

export default defineConfig({
  testDir: 'e2e',
  timeout: 15_000,
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: 'list',
  use: {
    baseURL: `http://localhost:${PORT}`,
    // The narrowest phone we support.
    viewport: { width: 360, height: 640 },
    isMobile: true,
    hasTouch: true,
    locale: 'it-IT',
    // Locally, the installed Chrome saves a download.
    ...(process.env.CI ? {} : { channel: 'chrome' }),
  },
  webServer: {
    command: `npm run build && npm run preview -- --port ${PORT} --strictPort`,
    port: PORT,
    reuseExistingServer: !process.env.CI,
  },
});
