# Changelog

## 1.0.0 - 2025-11-19
- Created static HTML project under `root/webapp`.
- Reproduced issues from `ui_bug_spec.json` in `index_broken.html`:
  - UI-001: Action button overlaps title at < 400px width
  - UI-002: Placeholder unreadable in dark mode
  - UI-003: Modal not vertically centered
- Implemented fixes in `index.html` and updated `styles.css` and `script.js` to:
  - Use flexible topbar layout that wraps on narrow viewports
  - Improve placeholder contrast in dark mode
  - Vertically center modal with flexbox
- Added Playwright tests under `tests/`, scripts for setup and running tests, and screenshots.
