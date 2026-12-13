import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
  timeout: 15_000,
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'], launchOptions: { args: ['--js-flags=--expose-gc'] } } },
  ],
});
