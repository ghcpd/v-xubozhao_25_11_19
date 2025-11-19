#!/usr/bin/env bash
set -eo pipefail

cd "$(dirname "$0")"

echo "Installing Node dependencies..."
npm install

echo "Ensuring Playwright browsers are installed..."
npx playwright install --with-deps

echo "Setup complete."
