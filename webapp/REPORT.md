# UI Bug / UX Improvement Report

## Summary
Reproduced and fixed the following UI issues from `ui_bug_spec.json`:
- UI-001: Button overlapped with the title at small viewport widths (<400px).
- UI-002: Input placeholder unreadable in dark mode.
- UI-003: Modal dialog did not center vertically.

All issues are now fixed in `index.html`. A broken demonstration version is available under `index_broken.html`.

## How to run
1. Ensure Python 3 and Node.js are installed.
2. Start the server:
   - Linux/macOS: `./start-dev-server.sh`
   - Windows PowerShell: `./start-dev-server.ps1`
3. Run tests (requires npm and Playwright):
   - `./setup.sh`
   - `./run_tests.sh` or `./run_tests.ps1` (Windows)

The dev server serves `index.html` and `index_broken.html` at `http://127.0.0.1:5050/`. 

## Detected Issues & Fixes
- UI-001 Button overlaps title (index_broken.html)
  - Reproduction: `index_broken.html` demonstrates the issue when viewport width is 360px.
  - Cause: absolute-positioned button overlaying the header area and missing responsive needs.
  - Fix: In `styles.css` we used a flexible topbar layout with wrapping and a small-screen stack for action elements.
  - Verification: Playwright test `Button overlaps title on broken page at small width` reproduces the issue; `Button does not overlap title on fixed page at small width` verifies the fix.

- UI-002 Placeholder unreadable in dark mode
  - Reproduction: `index_broken.html` has a dark-mode where placeholder has insufficient contrast.
  - Cause: color values set incorrectly for placeholder pseudo-element in dark theme.
  - Fix: In `styles.css` ensure placeholder color meets contrast in dark mode by setting to a lighter color (e.g., `#9ca3af`) and using accessible color variables.
  - Verification: Playwright `Placeholder contrast is low in broken dark mode but acceptable in fixed` checks the computed placeholder colors.

- UI-003 Modal not vertically centered
  - Reproduction: `index_broken.html` closes the modal near the top of the screen in broken mode.
  - Cause: Modal contents relied on `margin-top` or offset without a centered container.
  - Fix: Use flexbox on the modal overlay to `align-items:center; justify-content:center` for centered modal. Broken shows `align-items:flex-start` to replicate.
  - Verification: Playwright `Modal vertically centered in fixed page, not centered in broken` ensures fixed modal is centered.

## Accessibility & UX Improvements
- Added `aria-label` to actionable elements and `role="dialog"` / `aria-modal="true"` to modal content for screen reader clarity.
- Improved focus outlines for keyboard users (`:focus` styles) to meet WCAG expectations.
- Improved placeholder contrast in dark mode and ensured it's readable on multiple devices.
- Used responsive CSS with media queries to stack header items on small viewports rather than overlapping.

## Files Created/Modified
- Added: `index_broken.html` (reproduction), `index.html` (fixed), `styles.css`, `script.js`, `setup.sh`, `start-dev-server.sh`, `start-dev-server.ps1`, `run_tests.sh`, `run_tests.ps1`, `debug.js`, `tests/ui.spec.js`, `playwright.config.js`, `package.json`, `README.md`, `CHANGELOG.md`, `REPORT.md`.

## Test Results
- Total Playwright tests: 4
- Passed: 4
- Screenshots saved in `screenshots/`:
  - `broken_overlap.png` - demonstrates button overlap in broken view
  - `fixed_no_overlap.png` - demonstrates fix
  - `broken_placeholder.png` - demonstrates dark placeholder issue
  - `fixed_placeholder.png` - demonstrates fix
  - `broken_modal.png` - modal in broken mode (not centered)
  - `fixed_modal.png` - modal in fixed mode (centered)

## Recommendations
- Consider adding responsive tests for more viewport sizes (440, 375, 320 widths).
- Introduce visual regression testing (Playwright snapshot or Percy) to prevent CSS regressions.
- Add keyboard and screen reader tests to ensure modal behavior and focus management.
- Use CSS variables and tokens to maintain color accessibility and centralize theme variables.

---

Generated: 2025-11-19
