# eRental Automation

This is a Playwright TypeScript project using Page Object Model for testing https://erental2-dev.epicpartner.vn/home.

## Setup

1. Install dependencies: `npm install`
2. Install Playwright browsers: `npx playwright install`

## Running Tests

- Run all tests: `npm test`
- Run tests in headed mode: `npm run test:headed`
- Run tests with UI: `npm run test:ui`

## Project Structure

- `pages/`: Page Object Model classes
  - `BasePage.ts`: Base class for all pages
  - `HomePage.ts`: Page object for the home page
- `tests/`: Test files
  - `home.spec.ts`: Tests for the home page
- `playwright.config.ts`: Playwright configuration
- `tsconfig.json`: TypeScript configuration

## Notes

- Update the selectors in `HomePage.ts` based on the actual HTML structure of the website.
- Add more page objects and tests as needed for other pages.