# UI Bug Fix Demo

This is a minimal static HTML project that reproduces and fixes the UI issues described in `ui_bug_spec.json`:

- **UI-001**: Button overlaps title on narrow viewports (< 400px)
- **UI-002**: Text input placeholder unreadable in dark mode
- **UI-003**: Modal dialog not centered vertically

## Getting Started

```bash
./setup.sh       # Install dependencies and Playwright browsers
./run_tests.sh   # Run Playwright UI tests and capture screenshots
npm run start    # Serve the static site at http://localhost:3000
pytest -v        # (optional) runs a pytest wrapper that delegates to Playwright
```

On Windows, run the scripts with `bash` (e.g., Git Bash) or run commands manually:

```powershell
npm install
npm run start
pip install -r requirements.txt  # optional
pytest -v                        # optional; calls `npx playwright test`
npx playwright install chromium
npx playwright test --reporter=line
```

## Project Structure

- `index.html` – UI markup
- `styles.css` – Responsive styles with light/dark mode support
- `script.js` – Modal logic and focus management
- `tests/ui.spec.ts` – Automated UI tests (Playwright)
- `screenshots/ui-fixed.png` – Captured during tests
- `report.md` – Issue detection and fixes summary

## Notes

- Dev server listens on **http://localhost:3000**.
- Playwright is configured to reuse an existing server if running.
