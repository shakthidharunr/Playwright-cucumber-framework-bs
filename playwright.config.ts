import { defineConfig } from '@playwright/test';
import * as dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  use: {
    baseURL: 'https://example.com',
    screenshot: 'only-on-failure',
    video: 'off',
  },
  reporter: [['list']],
});
