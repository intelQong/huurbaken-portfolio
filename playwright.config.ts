import { defineConfig, devices } from '@playwright/test';

// BASE_URL=https://huurbaken-nl.pages.dev runs the suite against a deployment instead of a local server.
const live = process.env.BASE_URL;

export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 45_000,
  fullyParallel: true,
  retries: 0,
  reporter: [['list']],
  use: { baseURL: live ?? 'http://localhost:8788', trace: 'retain-on-failure' },
  webServer: live ? undefined : {
    command: 'npm run build && npx wrangler pages dev dist --port 8788',
    url: 'http://localhost:8788/nl/',
    reuseExistingServer: true,
    timeout: 180_000,
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'iphone', use: { ...devices['iPhone 13'] } },
  ],
});
