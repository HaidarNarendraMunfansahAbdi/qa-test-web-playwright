# SauceDemo E2E Web Automation (Playwright + Cucumber + TypeScript)

An end-to-end (E2E) web test automation suite for [SauceDemo](https://www.saucedemo.com) built as part of a QA Technical Test portfolio. The project combines **Playwright**, **Cucumber.js (BDD Gherkin)**, **TypeScript**, the **Page Object Model (POM)** design pattern, and **Allure Report** for structured test execution reporting and failure diagnostics.

## Tech Stack

- **Test Automation:** [Playwright](https://playwright.dev/) (`@playwright/test`) — Chromium browser automation and assertions
- **BDD Framework:** [Cucumber.js](https://cucumber.io/) (`@cucumber/cucumber`) — Gherkin feature specifications and step definitions
- **Language & Runtime:** [TypeScript](https://www.typescriptlang.org/) executed via [`tsx`](https://github.com/privatenumber/tsx) (`tsx/cjs`)
- **Design Pattern:** Page Object Model (POM) for clean separation of page locators, actions, and test steps
- **Reporting:** [Allure Report](https://allurereport.org/) (`allure-cucumberjs` & `allure-commandline`) with automatic full-page screenshots attached on failed scenarios

## Project Structure

```text
qa-test-web-playwright/
├── features/
│   └── saucedemo.feature        # Gherkin feature file with 4 E2E scenarios
├── src/
│   ├── pages/                   # Page Object Model classes
│   │   ├── LoginPage.ts         # Login page locators and actions
│   │   ├── InventoryPage.ts     # Products page locators, cart & logout actions
│   │   └── CartPage.ts          # Cart page locators
│   ├── steps/
│   │   └── saucedemo.steps.ts   # Cucumber step definitions & Playwright assertions
│   └── support/
│       ├── world.ts             # Custom Cucumber World holding Playwright instances
│       └── hook.ts              # Before/After hooks (browser lifecycle & failure screenshots)
├── cucumber.js                  # Cucumber configuration (paths, tsx, Allure reporter)
├── tsconfig.json                # TypeScript compiler configuration
└── package.json                 # Dependencies and npm scripts
```

## Test Scenarios Covered

All scenarios are defined in [`features/saucedemo.feature`](features/saucedemo.feature):

| # | Scenario | Description |
| --- | --- | --- |
| 1 | **Successful login with valid credentials** | Logs in using `standard_user` / `secret_sauce` and verifies redirection to `/inventory.html` with the `Products` page title. |
| 2 | **Failed login with locked out user** | Attempts login using `locked_out_user` / `secret_sauce` and verifies that an error message containing `"Sorry, this user has been locked out"` is displayed. |
| 3 | **Add product to cart and open cart page** | Logs in, adds `"Sauce Labs Backpack"` to the cart, verifies the cart badge displays `1`, navigates to `/cart.html` (`Your Cart`), and confirms `"Sauce Labs Backpack"` is listed. |
| 4 | **Open navigation menu and logout** | Logs in, opens the sidebar burger menu, clicks `Logout`, and verifies the user is returned to `https://www.saucedemo.com/` with the login button visible. |

## Prerequisites

- **Node.js** v18 or higher (includes `npm`)
- **Java JDK** (required by `allure-commandline` to generate and serve Allure HTML reports)

## Installation & Running Tests

1. **Install project dependencies:**

   ```bash
   npm install
   ```

2. **Install Playwright Chromium browser:**

   ```bash
   npx playwright install chromium
   ```

3. **Run the E2E test suite:**

   ```bash
   npm test
   ```

   > **Note:** In [`src/support/hook.ts`](src/support/hook.ts), Chromium is configured with `headless: false` and `slowMo: 150` for clear visual observation during test runs and live demos, with a default step timeout of 30 seconds. Results are output to `allure-results/`.

4. **Generate and open the Allure Report:**

   ```bash
   npm run report
   ```

   This runs `npm run allure:generate` (`allure generate allure-results --clean -o allure-report`) followed by `npm run allure:open` (`allure open allure-report`).
