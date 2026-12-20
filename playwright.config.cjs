const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
    testDir: './tests',
    testMatch: '**/*.spec.cjs',
    use: {
        baseURL: 'http://127.0.0.1:43173',
        browserName: 'chromium',
        headless: true
    },
    webServer: {
        command: 'node tests/server.cjs',
        url: 'http://127.0.0.1:43173/',
        reuseExistingServer: false,
        timeout: 30000
    }
});
