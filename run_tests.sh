#!/bin/bash

echo "🧪 Running UI Bug Tests..."
echo ""

# Check if dev server is running
if ! curl -s http://localhost:8080 > /dev/null; then
    echo "⚠️  Dev server is not running. Starting it now..."
    echo ""
    
    # Check if yarn is available
    if command -v yarn &> /dev/null; then
        yarn dev &
    else
        npm run dev &
    fi
    
    SERVER_PID=$!
    echo "Waiting for server to start..."
    
    # Wait for server to be ready (max 60 seconds)
    for i in {1..60}; do
        if curl -s http://localhost:8080 > /dev/null; then
            echo "✅ Server is ready!"
            break
        fi
        sleep 1
    done
    
    if ! curl -s http://localhost:8080 > /dev/null; then
        echo "❌ Failed to start dev server"
        exit 1
    fi
    
    STARTED_SERVER=true
else
    echo "✅ Dev server is already running"
    STARTED_SERVER=false
fi

echo ""
echo "Running Playwright tests..."
echo ""

# Run tests
npx playwright test

TEST_EXIT_CODE=$?

# Generate HTML report
echo ""
echo "📊 Generating test report..."
npx playwright show-report

# Cleanup: stop server if we started it
if [ "$STARTED_SERVER" = true ]; then
    echo ""
    echo "🛑 Stopping dev server..."
    kill $SERVER_PID 2>/dev/null
fi

echo ""
if [ $TEST_EXIT_CODE -eq 0 ]; then
    echo "✅ All tests passed!"
else
    echo "❌ Some tests failed. Check the report for details."
fi

exit $TEST_EXIT_CODE
