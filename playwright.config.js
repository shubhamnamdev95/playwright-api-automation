const { defineConfig } = require('@playwright/test');
require('dotenv').config();

module.exports = defineConfig({
  testDir: './tests',
  reporter: [['list'], ['html', { outputFolder: 'report' }]],

  use: {
    baseURL: process.env.BASE_URL || 'https://reqres.in/api',
    trace: 'retain-on-failure'
  },

  projects: [
    { name: 'api' }
  ]
});
