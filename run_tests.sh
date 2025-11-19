#!/usr/bin/env bash
set -e
ROOT="$(cd "$(dirname "$0")" && pwd)"
cd "$ROOT/webapp"
# Start server in background
nohup python -m http.server 3000 > /tmp/html_server.log 2>&1 &
echo $! > /tmp/webapp_server.pid
sleep 1
node tests/test_ui.js
