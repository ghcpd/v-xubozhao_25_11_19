#!/usr/bin/env bash
set -eo pipefail

cd "$(dirname "$0")"

npx playwright test "$@"
