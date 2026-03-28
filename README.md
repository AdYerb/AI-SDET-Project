# SauceDemo Test Automation Framework

A production-ready end-to-end test automation framework for [SauceDemo](https://www.saucedemo.com) built with TypeScript and Playwright, following Page Object Model patterns.

## 🚀 Features

- **Page Object Model (POM)**: Clean separation of test logic and page interactions
- **TypeScript**: Strongly typed code for better maintainability
- **Playwright**: Modern, reliable E2E testing framework
- **CI/CD**: GitHub Actions pipeline for automated testing
- **Comprehensive Test Suite**: 10+ test specifications covering login, inventory, cart, and checkout flows
- **Best Practices**: Role-based locators, auto-retry assertions, no hard waits

## 📁 Project Structure

```
src/
├── pages/           # Page Object Models
│   ├── BasePage.ts
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── components/      # Reusable UI components
│   └── BaseComponent.ts
├── utils/           # Utility functions
│   ├── logger.ts
│   └── envHelper.ts
└── fixtures/        # Test fixtures and setup
    └── BaseTest.ts
tests/
└── e2e/             # Test specifications
    ├── login.spec.ts
    ├── inventory.spec.ts
    ├── cart.spec.ts
    ├── checkout.spec.ts
    └── example.test.ts
.github/workflows/
└── playwright.yml  # CI/CD pipeline
.env.example         # Environment variables template
```

## 🛠️ Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd sdet-project
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

4. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your test credentials.

## 🔐 Test Credentials

The framework uses environment variables for test credentials:

- **SAUCE_USERNAME**: `standard_user`
- **SAUCE_PASSWORD**: `secret_sauce`

These are the standard credentials for SauceDemo. Update `.env` if needed.

## ▶️ Running Tests

### Run all tests:
```bash
npm test
```

### Run tests in headed mode (visible browser):
```bash
npm run test:headed
```

### Run tests with UI mode:
```bash
npm run test:ui
```

### View test report:
```bash
npm run report
```

### Run specific test file:
```bash
npx playwright test tests/e2e/login.spec.ts
```

## 🧪 Test Coverage

The framework includes comprehensive test coverage for:

- **Login Functionality**: Valid and invalid login scenarios
- **Inventory Management**: Adding/removing items from cart
- **Cart Operations**: Viewing cart contents, removing items
- **Checkout Process**: Complete purchase flow with form validation

## 🔧 Configuration

- **Base URL**: Configured for SauceDemo (https://www.saucedemo.com)
- **Browsers**: Chromium (expandable to Firefox, WebKit)
- **Retries**: Automatic retries on CI, none locally
- **Tracing**: Trace collection on first retry for debugging

## 🤖 AI-Assisted Development

This framework was developed with AI assistance, demonstrating:
- Code generation and refactoring
- Test case design and implementation
- Best practices implementation
- Documentation generation
- CI/CD pipeline setup

## 📊 CI/CD Pipeline

GitHub Actions automatically runs tests on:
- Push to main/master branches
- Pull requests

The pipeline includes:
- Dependency installation
- Browser setup
- Test execution
- Report generation and artifact upload

## 📝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## 📄 License

This project is licensed under the ISC License.