# Playwright Test Suite for Conduit

This repository contains automated end-to-end tests for the Conduit application using Playwright, a modern testing framework for web applications.

## Overview

The test suite includes comprehensive tests for the following features:

- **Authentication**: User login and session management
- **Article Management**: Creating, viewing, and deleting articles
- **Feed Navigation**: Global feed display with mocked API responses
- **UI Interactions**: Navigation and user interface testing

## Test Cases

### 1. Has Title Test
Tests the basic page load and article list functionality:
- Verifies the navbar displays the "conduit" brand
- Mocks API responses to return predefined article data
- Confirms the mocked article title and description appear in the UI
- Validates that the first article in the feed matches the mocked content

### 2. Delete Article Test
Tests the complete article deletion workflow:
- Authenticates using the API to obtain an access token
- Creates a new test article programmatically via API
- Navigates to the Global Feed in the UI
- Clicks on the article and deletes it using the Delete button
- Verifies the article no longer appears in the feed

### 3. Create Article Test
Tests the article creation workflow through the UI:
- Navigates to "New Article" page
- Fills in article title, description, and body content
- Publishes the article
- Verifies the article appears on the article page
- Navigates back to Global Feed and confirms the article is displayed

## Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npx playwright install
```

### Test Data

The test suite uses mock data from `test-data/tags.json`. This file should contain the tag list returned by the mocked API endpoint:

```json
{
  "tags": ["tag1", "tag2", "tag3"]
}
```

## Configuration

### Test Credentials
Update the following credentials in the `beforeEach` hook to match your environment:
- **Email**: `emre66@emre.com`
- **Password**: `12345678`
- **Base URL**: `https://conduit.bondaracademy.com/`
- **API URL**: `https://conduit-api.bondaracademy.com/`

### API Mocking

The tests use Playwright's `page.route()` to intercept and mock API responses:

- **Tags API**: Intercepts `/api/tags` and returns mock data from `tags.json`
- **Articles API**: Mocks `/api/articles?limit=10&offset=0` to return custom article data
- **Login API**: Used in the delete article test to obtain an authentication token

## Running Tests

### Run all tests
```bash
npx playwright test
```

### Run a specific test file
```bash
npx playwright test tests/your-test-file.spec.ts
```

### Run tests in headed mode (with browser UI)
```bash
npx playwright test --headed
```

### Run tests with specific browser
```bash
npx playwright test --project=chromium
```

### Debug mode
```bash
npx playwright test --debug
```

### View test report
```bash
npx playwright show-report
```

## Before Each Hook

The `beforeEach` hook runs before each test and handles:
1. Mocking the tags API response
2. Navigating to the application URL
3. Logging in with test credentials
4. Waiting for network requests to complete

This ensures each test starts from a consistent authenticated state.

## Common Issues and Troubleshooting

### Tests timing out
- Ensure the application URL is accessible
- Check that `waitUntil: 'networkidle'` is appropriate for your application
- Verify network connectivity and API availability

### Login failures
- Confirm test credentials are correct
- Check that the authentication endpoint is responding
- Verify the application supports the given username/password

### API mocking not working
- Ensure route patterns match the actual API URLs
- Check that `route.fulfill()` is called before the request completes
- Verify the mocked response format matches the application's expectations

### Element not found errors
- Check that selectors (role, text, class) match current UI
- Use `--headed` mode to visually debug selector issues
- Ensure elements are visible and not hidden behind modals

## Best Practices

- **Use semantic selectors**: Prefer `getByRole()` and `getByText()` over CSS selectors
- **Wait strategically**: Use explicit waits only when necessary; prefer Playwright's auto-waiting
- **Keep tests focused**: Each test should verify one specific behavior
- **Use API for setup**: Authenticate via API when possible rather than repeating UI interactions
- **Mock external dependencies**: Intercept API calls to make tests fast and reliable
- **Use descriptive test names**: Clear test names help identify failures quickly

## Project Structure

```
.
├── tests/
│   └── [test-files].spec.ts
├── test-data/
│   └── tags.json
├── playwright.config.ts
└── package.json
```

## Continuous Integration

These tests can be integrated into CI/CD pipelines using:

```yaml
# Example GitHub Actions workflow
- name: Run Playwright tests
  run: npx playwright test

- name: Upload test results
  if: always()
  uses: actions/upload-artifact@v2
  with:
    name: playwright-report
    path: playwright-report/
```

## Additional Resources

- [Playwright Documentation](https://playwright.dev)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)
- [Best Practices](https://playwright.dev/docs/best-practices)
- [Debugging Tests](https://playwright.dev/docs/debug)

