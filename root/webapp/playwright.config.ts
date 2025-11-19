import { defineConfig } from "@playwright/test";
import path from "path";

export default defineConfig({
  testDir: path.join(__dirname, "tests"),
  fullyParallel: true,
  reporter: [["list"], ["html", { outputFolder: "playwright-report", open: "never" }]],
  use: {
    baseURL: "http://localhost:8000",
    viewport: { width: 1280, height: 720 }
  },
  webServer: {
    command: process.platform === "win32" ? "python -m http.server 8000" : "python3 -m http.server 8000",
    port: 8000,
    reuseExistingServer: true,
    cwd: __dirname,
    timeout: 120000
  }
});
