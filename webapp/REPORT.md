# UI Bug Report & Fix Summary

## Detected Issues
- **UI-001** – Header call-to-action overlapped the title below 400px due to rigid flex sizing. Verified on a 360px viewport.
- **UI-002** – Placeholder text blended with the dark mode background resulting in poor contrast.
- **UI-003** – Modal container anchored to the top of the page rather than the viewport center, leading to difficult visibility on tall screens.

## Remediation
- Switched the header layout to a wrapping flex container with a stacked layout below 400px so buttons no longer overlap titles.
- Added theme-driven CSS variables for placeholders and inputs, guaranteeing WCAG-friendly contrast in light and dark modes.
- Rebuilt the modal overlay with viewport-level flex centering and ensured focus management for improved accessibility.

## Recommendations
- Maintain responsive testing for key breakpoints (360px, 768px, 1280px) in future changes.
- Keep theme tokens consolidated in CSS variables to simplify future contrast audits.
- Extend automated tests to cover keyboard-only navigation states.
