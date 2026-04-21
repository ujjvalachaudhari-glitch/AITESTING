# Playwright Testing Project

A Playwright-based automated testing project for AI Testing.

## Project Structure

```
├── tests/
│   └── e2e/              # End-to-end test files
├── playwright.config.ts  # Playwright configuration
├── package.json          # Project dependencies
├── tsconfig.json         # TypeScript configuration
└── README.md             # This file
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npx playwright install
```

## Running Tests

- Run all tests:
```bash
npm test
```

- Run tests in headed mode (visible browser):
```bash
npm run test:headed
```

- Run tests in debug mode:
```bash
npm run test:debug
```

- Run tests in UI mode:
```bash
npm run test:ui
```

- View test report:
```bash
npm run test:report
```

## Configuration

The project is configured to run tests against:
- **Browsers**: Chromium, Firefox, WebKit
- **Mobile**: Pixel 5, iPhone 12
- **Base URL**: http://localhost:3000 (can be updated in `playwright.config.ts`)

## Writing Tests

Create test files in the `tests/e2e/` directory with `.spec.ts` extension.

Example test structure:
```typescript
import { test, expect } from '@playwright/test';

test('test description', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle('Title');
});
```

## Documentation

- [Playwright Documentation](https://playwright.dev)
- [Test API](https://playwright.dev/docs/api/class-test)
- [Selectors](https://playwright.dev/docs/locators)
