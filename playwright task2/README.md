# Playwright User Purchase Flow Automation

## Description

This project automates an end-to-end user purchase flow on the SauceDemo e-commerce application using Playwright and the Page Object Model (POM) design pattern.

### Automated Test Flow

1. Launch application
2. Login with valid credentials
3. Verify successful login
4. Select product from inventory
5. Add product to cart
6. Verify cart contents
7. Proceed to checkout
8. Complete purchase
9. Verify order confirmation message
10. Logout

> Note: SauceDemo does not provide a product search functionality. Product selection from the inventory page has been used instead.

---

## Tech Stack

- Playwright
- Node.js
- JavaScript
- npm

---

## Project Features

- Page Object Model (POM) framework
- Reusable page classes
- Test data separation
- HTML reporting
- Screenshot capture on failure
- Video recording on failure
- Trace collection on failure
- Cross-browser support configuration (Playwright)

---

## Installation

Clone the repository:

```bash
git clone https://github.com/guleria-ritika-tft/Task2-Playwright-Task-User-Purchase-Flow.git
```

Navigate to the project directory:

```bash
cd Task2-Playwright-Task-User-Purchase-Flow
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

---

## Running Tests

Run all tests:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run a specific test:

```bash
npx playwright test tests/example.spec.ts
```

---

## View Test Report

Generate and open the Playwright HTML report:

```bash
npx playwright show-report
```

---

## Project Structure

```text
project-root/
│
├── tests/
│   └── example.spec.ts
│
├── page-objects/
│   ├── loginPage.ts
│   ├── inventoryPage.ts
│   ├── cartPage.ts
│   ├── checkoutPage.ts
│   └── checkoutCompletePage.ts
│
├── test-data/
│   └── user.ts
│
├── playwright.config.js
├── package.json
├── .gitignore
└── README.md
```

---

## Framework Design

This project follows the Page Object Model (POM) design pattern.

Each page object contains:

- Page locators
- Page actions
- Reusable methods

### Benefits

- Improved maintainability
- Better code reusability
- Easier test scalability
- Cleaner test scripts

---

## Reporting and Debugging

The framework is configured to automatically generate:

- HTML Reports
- Screenshots on failure
- Videos on failure
- Traces on failure

These artifacts help in debugging failed test executions efficiently.

---

## Author

Ritika Guleria
