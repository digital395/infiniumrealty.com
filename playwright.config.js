const { defineConfig } = require('@playwright/test');

process.env.BASE_URL ||= 'http://localhost:3000';
const local = process.env.BASE_URL.startsWith('http://localhost');

module.exports = defineConfig({
  testDir: './e2e',
  workers: 1,
  reporter: [['list'], ['html', { open: 'never' }]],
  webServer: local
    ? {
        command: 'npm run build && npm run start',
        url: process.env.BASE_URL,
        reuseExistingServer: true,
        timeout: 300000,
      }
    : undefined,
});
