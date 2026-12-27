const { defineConfig } = require('@playwright/test');

const baseURL = 'http://127.0.0.1:4182';
module.exports = defineConfig({
  testDir: './tests',
  outputDir: 'playwright-results',
  use: {
    baseURL,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'node tests/server.js',
    url: baseURL + '/index.html',
  },
});
