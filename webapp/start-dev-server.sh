#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"
nohup python3 -m http.server 5050 --bind 127.0.0.1 > /tmp/html_server.log 2>&1 &
echo "Server started on http://localhost:5050"