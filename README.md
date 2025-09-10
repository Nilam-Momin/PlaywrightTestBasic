# Basic Playwright Test Automation Framework

A simple test automation framework built with Playwright and TypeScript for testing login, register, and logout functionality.

## Project Structure

```
BasicPlaywright/
├── src/
│   ├── pages/
│   │   ├── base.ts          # Base page with common methods
│   │   └── login.page.ts    # Login page object
│   └── utils/
│       ├── hooks.ts         # Test fixtures and custom test setup
│       └── testData.ts      # Test data and credentials
├── tests/
│   └── e2e/
│       └── login-positive.spec.ts  # Login test cases
├── playwright.config.ts     # Playwright configuration
└── package.json
```

## Setup

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npx playwright install
```

## Running Tests

```bash
# Run all tests
npm test

# Run tests in headed mode (visible browser)
npm run test:headed

# Run tests in debug mode
npm run test:debug

# Run tests with UI mode
npm run test:ui

# Show test report
npm run report
```

## Test Data

Update credentials in `src/utils/testData.ts`:
```typescript
export const testData = {
    validUser: {
        email: 'your-email@example.com',
        password: 'your-password'
    }
};
```

## Features

- **Page Object Model** - Organized and maintainable test structure
- **Custom Fixtures** - Automatic page object injection
- **Base Page** - Reusable common methods
- **TypeScript** - Type safety and better IDE support
- **Test Data Management** - Centralized test credentials

## Test Site

Tests run against: `https://thinking-tester-contact-list.herokuapp.com`