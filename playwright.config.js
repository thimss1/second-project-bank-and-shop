// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
    // Where Playwright looks for test files
    testDir: './tests',

    // Max time for one whole test (30 seconds)
    timeout: 30_000,

    // Max time for each expect check (5 seconds)
    expect: { timeout: 5_000 },

    // No retries, so failures show up right away
    retries: 0,

    // Test output (screenshots, videos, traces) land here
    outputDir: 'test-results',

    // HTML report will go to ./playwright-report
    reporter: [['html', { open: 'never', outputFolder: 'playwright-report' }]],

    use: {
        // Auto-trace; keep it only when a test fails
        trace: 'retain-on-failure',

        // Auto-screenshot on failure
        screenshot: 'only-on-failure',

        // Record video; keep it only when a test fails
        video: 'retain-on-failure',

        // Nice for debugging viewport issues
        viewport: { width: 1366, height: 768 },

        // Max time for one click, fill, etc. (10 seconds)
        actionTimeout: 10_000,

        // Max time for a page to load (20 seconds)
        navigationTimeout: 20_000,
    },

    // Run every test in these four browsers
    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] },
        },
        {
            name: 'firefox',
            use: { ...devices['Desktop Firefox'] },
        },
        //{
         //   name: 'webkit',
        //   use: { ...devices['Desktop Safari'] },
        //},
        {
            name: 'edge',
            use: { ...devices['Desktop Edge'], channel: 'msedge' },
        },
    ],
});