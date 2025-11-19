#!/usr/bin/env bash
set -e
cd "$(dirname "$0")/webapp"
if ! command -v node >/dev/null 2>&1; then
  echo "Node not found. Please install Node.js to run tests with Puppeteer or skip tests."
  exit 1
fi
npm install

echo "Setup complete. Start server with: cd webapp && npm start"