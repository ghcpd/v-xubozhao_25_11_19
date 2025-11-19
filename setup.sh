#!/bin/bash

echo "🚀 Setting up UI Bug Demo Project..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if yarn is installed, if not use npm
if command -v yarn &> /dev/null; then
    PACKAGE_MANAGER="yarn"
else
    PACKAGE_MANAGER="npm"
fi

echo "📦 Using package manager: $PACKAGE_MANAGER"

# Install dependencies
echo "📥 Installing dependencies..."
if [ "$PACKAGE_MANAGER" = "yarn" ]; then
    yarn install
else
    npm install
fi

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

# Install Playwright browsers
echo "🎭 Installing Playwright browsers..."
npx playwright install chromium

if [ $? -ne 0 ]; then
    echo "⚠️  Warning: Failed to install Playwright browsers"
fi

echo "✅ Setup complete!"
echo ""
echo "To start the development server, run:"
echo "  $PACKAGE_MANAGER dev"
echo ""
echo "To run tests, run:"
echo "  ./run_tests.sh"
