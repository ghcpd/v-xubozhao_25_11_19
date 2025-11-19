# UI Bug / UX Improvement Report

## Input
- `ui_bug_spec.json`
- Issues:
  - **UI-001**: Button overlaps title when viewport width < 400px
  - **UI-002**: Text input placeholder is unreadable in dark mode
  - **UI-003**: Modal dialog does not center vertically

## Detected Issues & Fixes

| ID      | Detection Approach | Fix Implemented | Validation |
|---------|--------------------|-----------------|------------|
| UI-001  | Checked header layout at 320px viewport and computed overlap area between title and button. | Header uses `flex-wrap` with responsive media query `@media (max-width: 400px)` to stack button below the title; gap ensures spacing. | Playwright test asserts zero overlap at 320px.
| UI-002  | Simulated `prefers-color-scheme: dark`; computed contrast ratio of placeholder vs input background. | CSS variables with dark-mode overrides increase placeholder contrast (`--placeholder-color: #9ca3af`). | Playwright test enforces contrast ≥ 4.5:1.
| UI-003  | Opened modal and compared dialog center to viewport center with tolerance. | Modal overlay uses `display: flex; align-items: center; justify-content: center;` ensuring vertical/horizontal centering. | Playwright test asserts centering within 5px tolerance.

## UX Improvement Suggestions
- Provide a visible focus outline for interactive elements (current browser defaults preserved).
- Consider adding a dark-mode toggle to preview themes explicitly.
- Add form validation and ARIA live regions for feedback in production scenarios.

## Files of Interest
- `index.html` – Accessible markup, modal structure
- `styles.css` – Responsive header, dark-mode variables, modal centering
- `script.js` – Modal open/close, focus trap, Escape handling
- `tests/ui.spec.ts` – Automated assertions and screenshot capture

## Test Summary
- Playwright tests validate responsiveness, contrast, and modal alignment.
- Screenshot captured at `screenshots/ui-fixed.png`.
