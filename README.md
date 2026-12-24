# Playwright Learning

A Playwright learning project with TypeScript examples for browser tests, generated-style interactions, test annotations, direct browser automation, and isolated browser contexts.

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

## Playwright Test specs

The `*.spec.ts` files under [`tests/`](tests/) are discovered by `npx playwright test`. They use the Playwright Test runner and demonstrate:

### Playwright basics

[`tests/01_Playwright_Basics/01_example.spec.ts`](tests/01_Playwright_Basics/01_example.spec.ts) contains two tests against `https://playwright.dev/`:

- `has title` checks that the page title contains "Playwright".
- `get started link` clicks the accessible "Get started" link and checks that the Installation heading is visible.

These examples use the built-in `page` fixture, role-based locators, navigation, and auto-retrying assertions.

[`tests/01_Playwright_Basics/04_tta_verify.spec.ts`](tests/01_Playwright_Basics/04_tta_verify.spec.ts) has the `verify tta application` test, which opens `https://sdet.live`. It currently checks navigation only and has no assertion.

### Cart interaction

[`tests/02_Playwright_Codegen/05_TTA_Cart_Codegen.spec.ts`](tests/02_Playwright_Codegen/05_TTA_Cart_Codegen.spec.ts) contains the `test` case. It opens the Testing Academy cart page, fills in the username and password fields, submits the login form, and checks that an invalid-credentials error is displayed.

### Test annotations and grouping

[`tests/03_Test_Annotations/06_TTA_Annotations.spec.ts`](tests/03_Test_Annotations/06_TTA_Annotations.spec.ts) contains:

- `verify tta application` - empty test body.
- `verify payment` - skipped with `test.skip`.
- `login as Admin` - placeholder with an empty test body.
- `verfy cart total price` - marked as an expected failure with `test.fail`; its assertion expects `90` to equal `100`.
- `verify file upload` - marked with `test.fixme`.
- `full regression report` - calls `test.slow()` and logs the test timeout.
- `mobile layout` - opens `https://sdet.live`; marked fixme only when running WebKit.

[`tests/03_Test_Annotations/07_TTA_Describe.spec.ts`](tests/03_Test_Annotations/07_TTA_Describe.spec.ts) groups four login scenarios in `test.describe('verify login scenarios')`:

- `verify with valid crendentials` and `verify with invalid credentials` both navigate to the Testing Academy Playwright page without assertions.
- `verify admin page` is skipped with `test.skip`.
- `verify checkout` is marked with `test.fixme`.

Run the discovered specs with:

```bash
npx playwright test
```

## Standalone Playwright API examples

These `.ts` files are browser-automation scripts, not `*.spec.ts` files, so they are not run by `npx playwright test`:

- [`tests/01_Playwright_Basics/02_Multiple_Context.ts`](tests/01_Playwright_Basics/02_Multiple_Context.ts) launches Chromium visibly and creates separate Admin and Viewer browser contexts and pages for the VWO login page, then closes the contexts and browser.
- [`tests/01_Playwright_Basics/03_Normal_PW.ts`](tests/01_Playwright_Basics/03_Normal_PW.ts) launches Chromium visibly, creates a context and page, opens the VWO login page, prints its title, and closes the page, context, and browser.

Run these scripts separately using a TypeScript runner configured in your environment.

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

- `tests/01_Playwright_Basics/` - introductory specs and direct browser API examples
- `tests/02_Playwright_Codegen/` - cart interaction and error assertion
- `tests/03_Test_Annotations/` - skip, fixme, fail, slow, and describe examples
- `playwright.config.ts` - test runner and browser project configuration
- `.github/workflows/playwright.yml` - GitHub Actions workflow
