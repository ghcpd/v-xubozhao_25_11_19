#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"

# Start server
nohup python3 -m http.server 5050 > /tmp/html_server.log 2>&1 &
SERVER_PID=$!

echo "Started server (pid=$SERVER_PID)"

# Run tests
npm test || EXITCODE=$?

# Shutdown server
kill $SERVER_PID || true

exit ${EXITCODE:-0}