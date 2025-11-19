#!/usr/bin/env bash
set -euo pipefail

# Setup script for UI bug fix demo
ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT_DIR"

if ! command -v npm >/dev/null 2>&1; then
  echo "npm is required. Please install Node.js (>=16)." >&2
  exit 1
fi

npm install

# Install Playwright browsers (Chromium only for speed)
npx playwright install chromium

# Optional: install Python test dependencies
if command -v pip >/dev/null 2>&1; then
  pip install -r requirements.txt || true
fi

echo "Setup complete."