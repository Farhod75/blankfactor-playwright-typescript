# BlankFactor Playwright TypeScript Automation Framework

[![Playwright Tests](https://github.com/Farhod75/blankfactor-playwright-typescript/actions/workflows/playwright.yml/badge.svg)](https://github.com/Farhod75/blankfactor-playwright-typescript/actions/workflows/playwright.yml)

## 📋 Project Overview

Enterprise-grade test automation framework built with Playwright and TypeScript, featuring:
- **UI Automation** for BlankFactor website navigation
- **Comprehensive test suite** based on SRS requirements (login/logout system)
- **API testing** examples
- **BDD/Gherkin** feature files
- **Page Object Model** design pattern
- **CI/CD** integration with GitHub Actions

## 🎯 Project Purpose

This project demonstrates:
1. **Manual QA Skills:** Comprehensive test case design from SRS documentation
2. **Automation Expertise:** Playwright + TypeScript implementation
3. **Best Practices:** POM, fixtures, data-driven testing, CI/CD

## 🛠️ Tech Stack

- **Framework:** Playwright v1.40+
- **Language:** TypeScript
- **BDD:** Cucumber/Gherkin
- **CI/CD:** GitHub Actions
- **Reporting:** HTML, JSON
- **Design Pattern:** Page Object Model

## 📁 Project Structure
├── .github/workflows/ # CI/CD pipelines
├── tests/
│ ├── ui/ # UI test specs
│ ├── api/ # API test specs
│ └── fixtures/ # Test data
├── pages/ # Page Object Models
├── features/ # Gherkin BDD scenarios
├── test-cases/ # Manual test documentation
├── playwright.config.ts # Playwright configuration
└── README.md

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone repository
git clone https://github.com/Farhod75/blankfactor-playwright-typescript.git
cd blankfactor-playwright-typescript

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
#Running Tests
# Run all tests
npm test

# Run specific test file
npx playwright test tests/ui/blankfactor-nav.spec.ts

# Run tests in headed mode
npx playwright test --headed

# Run tests in specific browser
npx playwright test --project=chromium

# Run tests with UI mode
npx playwright test --ui

# Generate and open HTML report
npx playwright show-report

Test Coverage
### Note on Login Tests

The login tests in `tests/ui/login.spec.ts` are based on the SRS requirements document and demonstrate:
- Test case design from requirements documentation
- Understanding of authentication workflows
- Input validation testing

These tests are currently skipped because:
1. BlankFactor.com does not have a public login system
2. They were designed for a hypothetical application described in the SRS
3. They serve as documentation of QA test design skills

To run these tests, you would need:
- A deployed instance of the login application described in the SRS
- Valid test credentials
- Update the `baseURL` in `LoginPage.goto()` method
Automated Tests
BlankFactor Navigation Exercise
✅ Navigate to blankfactor.com
✅ Accept cookie policy
✅ Navigate to Industries > Retirement & Wealth
✅ Extract text from AI & Machine Learning tile
✅ Extracting AI-related text from Retirement & Wealth page
    AI-related Text: Automate your operations and get to market quickly and securely. Leverage predictive data analytics using machine learning to build reliable, yet forward-thinking financial solutions.
✅ Click "Let's get started"
✅ Verify URL and page title
### How to run

```bash
npm install
npx playwright install
npx playwright test tests/ui/blankfactor-nav.spec.ts --project=chromium
Technologies: Playwright, TypeScript, Page Object Model, UI automation for real production site.

SRS-Based Login Tests
✅ Successful login (Req 6.1.2, 6.1.3, 6.1.7)
✅ Failed login with invalid credentials (Req 6.1.4, 6.1.5)
✅ User logout (Req 6.1.3, 6.1.4, 6.1.8)
✅ Remember me functionality (Req 6.1.10)
✅ Username validation - length (Req 6.2.1)
✅ Password validation - length (Req 6.2.3)
API Tests
✅ GET request example
✅ POST request example
Manual Test Cases
See test-cases/manual-test-cases.md for complete manual test suite covering:

Login/logout scenarios
Session management
Input validation
Error handling
Performance requirements
🔄 CI/CD Pipeline
Tests run automatically on:

Push to main/master branch
Pull requests
View test results in GitHub Actions

📊 Test Reports
After test execution:


npx playwright show-report
Reports include:

Test execution summary
Screenshots on failure
Video recordings
Trace files for debugging
🎓 Key Features Demonstrated
1. Page Object Model
Clean separation of test logic and page interactions:


const homePage = new HomePage(page);
await homePage.goto();
await homePage.acceptPolicy();
2. TypeScript Type Safety

async getTitle(): Promise<string> {
  return await this.page.title();
}
3. Cross-Browser Testing
Configured for Chromium, Firefox, and WebKit

4. BDD/Gherkin Support
gherkin

Scenario: Successful login with valid credentials
  When I enter username "validUser" and password "validPass"
  Then I should be logged in
5. API Testing
typescript

const response = await request.get('/api/endpoint');
expect(response.ok()).toBeTruthy();
📚 Requirements Traceability
Requirement	Test Case	Status
6.1.2 - User login	TC-001, login.spec.ts	✅
6.1.4 - Failed login	TC-002, login.spec.ts	✅
6.1.3 - User logout	TC-003, login.spec.ts	✅
6.1.10 - Remember me	TC-005, login.spec.ts	✅
6.2.1 - Username validation	TC-006, TC-007	✅
6.2.3 - Password validation	TC-009, TC-010	✅
🤝 Contributing
This is a portfolio project. Feedback and suggestions welcome!

📧 Contact
Farhod Elbekov
SDET / QA Automation Engineer
LinkedIn | GitHub

📄 License
MIT License - feel free to use this project as a reference for your own work.

Note: This project was created as part of a technical assessment and portfolio demonstration for SDET/QA Automation Engineer roles.