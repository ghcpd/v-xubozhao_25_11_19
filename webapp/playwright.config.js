// @ts-check
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30 * 1000,
  expect: {
    timeout: 5000,
  },
  use: {
    baseURL: 'http://localhost:3000',
    viewport: { width: 1280, height: 720 },
    headless: true,
  },
  webServer: {
    command: 'python -m http.server 3000',
    port: 3000,
    reuseExistingServer: false, // always start our server to avoid stale content
    timeout: 120 * 1000,
    cwd: process.cwd(),
  },
});
