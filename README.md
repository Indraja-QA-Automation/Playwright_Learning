# Playwright Learning

A Playwright learning project with TypeScript examples for browser tests, direct browser automation, and isolated browser contexts. Examples currently navigate to the Playwright documentation, `https://sdet.live`, and the VWO login page.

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

## Playwright Test examples

The test files are in [`tests/01_Playwright_Basics/`](tests/01_Playwright_Basics/). Playwright Test discovers the `*.spec.ts` file names below when you run `npx playwright test`.

### Check a page title

In [`01_example.spec.ts`](tests/01_Playwright_Basics/01_example.spec.ts), the test navigates to the Playwright website and checks that the title contains "Playwright":

```ts
test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
});
```

This uses the built-in `page` fixture to navigate to a page and an auto-retrying Playwright assertion to check that its title contains "Playwright".

The same file also demonstrates finding and clicking a link by its accessible role and name, then checking that the Installation heading is visible:

```ts
test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await page.getByRole('link', { name: 'Get started' }).click();
  await expect(
    page.getByRole('heading', { name: 'Installation' })
  ).toBeVisible();
});
```

### Navigate to the TTA site

[`04_tta_verify.spec.ts`](tests/01_Playwright_Basics/04_tta_verify.spec.ts) defines a Playwright Test that opens `https://sdet.live`. It currently checks navigation only; it does not yet assert a title, element, or other application state.

Run the automatically discovered tests with:

```bash
npx playwright test
```

## Direct Playwright API practice

These `.ts` files are standalone browser-automation examples, not `*.spec.ts` test files, so they are not included in the normal `npx playwright test` run:

- [`03_Normal_PW.ts`](tests/01_Playwright_Basics/03_Normal_PW.ts) practices launching Chromium, creating a browser context and page, navigating to the VWO login page, reading the page title, and closing the page, context, and browser.
- [`02_Multiple_Context.ts`](tests/01_Playwright_Basics/02_Multiple_Context.ts) practices creating separate browser contexts and pages for Admin and Viewer sessions, navigating to the VWO login page, and closing each context and the browser.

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

- `tests/01_Playwright_Basics/` - Playwright Test specs and direct browser API examples
- `playwright.config.ts` - test runner and browser project configuration
- `.github/workflows/playwright.yml` - GitHub Actions workflow
