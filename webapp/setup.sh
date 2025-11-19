#!/usr/bin/env bash
set -e

# Basic setup script: install npm dev dependencies and Playwright browsers
if ! command -v npm >/dev/null 2>&1; then
  echo "npm not found: please install Node.js and npm first"
  exit 1
fi

cd "$(dirname "$0")"

echo "Installing npm packages..."
npm install

echo "Installing Playwright browsers..."
npx playwright install

echo "Setup complete. To start the dev server: run ./start-dev-server.sh or use 'cd root/webapp && python3 -m http.server 5050'"