# UI Bug Demo Project

This project demonstrates UI bugs and their fixes based on the specification in `ui_bug_spec.json`.

## Known Issues

The following UI/UX issues are demonstrated:

1. **UI-001**: Button overlaps with the title when viewport width < 400px
   - **Problem**: Fixed positioning with inflexible layout causes overlap on small screens
   - **Fix**: Use flexbox with proper wrapping and responsive sizing

2. **UI-002**: Text input placeholder is unreadable in dark mode
   - **Problem**: Placeholder color (#333333) has insufficient contrast in dark mode
   - **Fix**: Use lighter color (#a0a0a0) with better contrast ratio

3. **UI-003**: Modal dialog does not center vertically
   - **Problem**: Modal uses `alignItems: 'flex-start'` instead of `center`
   - **Fix**: Use `alignItems: 'center'` for proper vertical centering

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page with navigation
│   ├── globals.css         # Global styles
│   ├── buggy/
│   │   └── page.tsx        # Buggy UI implementation
│   └── fixed/
│       └── page.tsx        # Fixed UI implementation
├── tests/
│   └── ui.spec.ts          # Playwright tests
├── setup.sh                # Setup script
├── run_tests.sh            # Test execution script
├── package.json
├── tsconfig.json
├── playwright.config.ts
└── ui_bug_spec.json        # Bug specification
```

## Setup

Run the setup script to install dependencies:

```bash
chmod +x setup.sh
./setup.sh
```

Or manually:

```bash
npm install
npx playwright install chromium
```

## Running the Application

Start the development server:

```bash
npm run dev
```

The application will be available at http://localhost:8080

## Pages

- **Home** (`/`): Landing page with navigation to buggy and fixed versions
- **Buggy Version** (`/buggy`): Demonstrates all UI issues
- **Fixed Version** (`/fixed`): Shows corrected implementations

## Running Tests

Execute the test script:

```bash
chmod +x run_tests.sh
./run_tests.sh
```

Or manually:

```bash
npm run dev  # In one terminal
npm test     # In another terminal
```

## Test Coverage

The automated tests verify:

1. **Layout Responsiveness**: Button overlap detection on small viewports
2. **Color Contrast**: Placeholder readability in dark mode
3. **Component Alignment**: Modal vertical centering

## Technologies Used

- **Next.js 14**: React framework
- **TypeScript**: Type-safe JavaScript
- **Playwright**: End-to-end testing
- **React**: UI library

## Development Notes

- The buggy version intentionally demonstrates the issues from the specification
- The fixed version implements proper solutions with comments explaining the fixes
- All tests are automated and can be run in CI/CD pipelines
- The project uses responsive design principles and accessibility best practices
