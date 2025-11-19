// Reuse an existing server on port 3000 if present
import baseConfig from './playwright.config.js';

export default {
  ...baseConfig,
  webServer: {
    ...(baseConfig.webServer || {}),
    reuseExistingServer: true,
  },
};