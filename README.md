# Playwright Learning

A small Playwright Test project for practicing browser automation with TypeScript. The current example tests use the public Playwright website.

## Requirements

- Node.js (an active LTS release is recommended)
- npm

## Setup

Install the project dependencies and the Chromium browser used by the configured project:

```bash
npm ci
npx playwright install chromium
```

If you are developing on Linux and need Playwright to install browser system dependencies too, use:

```bash
npx playwright install --with-deps chromium
```

## Run the tests

Run all tests:

```bash
npx playwright test
```

Run the configured Chromium project explicitly:

```bash
npx playwright test --project=chromium
```

Useful ways to run or inspect tests:

```bash
npx playwright test --headed                 # Show the browser while tests run
npx playwright test --ui                      # Open Playwright's interactive test UI
npx playwright test --debug                   # Run with the Playwright Inspector
npx playwright test --grep "get started link" # Run tests whose title matches this text
npx playwright test --list                    # List tests without running them
```

The test runner writes an HTML report after a run. Open it with:

```bash
npx playwright show-report
```

## Examples in this project

The examples are in [`tests/01_example.spec.ts`](tests/01_example.spec.ts).

### Check a page title

```ts
test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
});
```

This uses the built-in `page` fixture to navigate to a page and an auto-retrying Playwright assertion to check that its title contains "Playwright".

### Find and click a link, then check a heading

```ts
test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await page.getByRole('link', { name: 'Get started' }).click();
  await expect(
    page.getByRole('heading', { name: 'Installation' })
  ).toBeVisible();
});
```

This demonstrates accessible role-based locators, clicking an element, and checking that the resulting page displays the expected heading.

## Configuration

[`playwright.config.ts`](playwright.config.ts) configures:

- `tests/` as the test directory
- Parallel test execution
- The HTML reporter
- Traces on the first retry
- A Chromium desktop-browser project
- Two retries and one worker in CI (`CI` environment variable set)
- A CI check that rejects accidentally committed `test.only` calls

Firefox, WebKit, mobile device profiles, branded browsers, and a local web server are present as commented examples in the configuration; they are not currently enabled.

## Continuous integration

The workflow in [`.github/workflows/playwright.yml`](.github/workflows/playwright.yml) runs on pushes and pull requests targeting `main` or `master`. It checks out the code, sets up Node.js, installs dependencies and Playwright browsers, runs the test suite, and uploads the HTML report.

## Project files

- `tests/01_example.spec.ts` - example title and navigation/assertion tests
- `playwright.config.ts` - test runner and browser project configuration
- `.github/workflows/playwright.yml` - GitHub Actions workflow
