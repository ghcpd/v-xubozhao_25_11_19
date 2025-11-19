# UI Quality Lab

This project reconstructs the UI bugs listed in `ui_bug_spec.json` and provides fixes, automated tests, and runnable scripts.

## Prerequisites
- Node.js 18+
- Python 3 (for the static dev server)
- Bash (for the helper scripts)

## Setup
```bash
./setup.sh
```

## Run the Dev Server
```bash
python -m http.server 8000
# or
python3 -m http.server 8000
```
Visit <http://localhost:8000>.

## Run Tests
```bash
./run_tests.sh
```

## Reports
- Automated UI report: `REPORT.md`
- Playwright HTML report: `playwright-report/index.html` (generated after a test run)
- Screenshots captured in `screenshots/`
