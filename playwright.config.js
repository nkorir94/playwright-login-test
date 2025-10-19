import { defineConfig } from '@playwright/test';

export default defineConfig({
  reporter: [
    ['list'],
    ['allure-playwright']
  ],
  use: {
    video: 'on', // record videos for each test
    screenshot: 'only-on-failure' // auto screenshot only when test fails
  }
});
