# UI Bug/UX Improvement Demo

This repo demonstrates reproduction of UI issues and fixes according to `ui_bug_spec.json`.

Start server (Linux/macOS):

  ./start-dev-server.sh (server binds to 127.0.0.1:5050)

Start server (Windows PowerShell):

  ./start-dev-server.ps1 (server binds to 127.0.0.1:5050)

Run tests (requires Node.js and Playwright):

  ./setup.sh
  ./run_tests.sh  (tests will run against http://127.0.0.1:5050)

Files:
- `index_broken.html` - Broken UI reproducing issues
- `index.html` - Fixed UI
- `styles.css` - Styles including broken variants
- `script.js` - Page behavior and toggles
- `tests/ui.spec.js` - Playwright tests

Changelog entries in `CHANGELOG.md`.