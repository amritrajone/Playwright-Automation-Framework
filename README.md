
# Playwright Automation Framework

An end-to-end test automation framework built using **Playwright, TypeScript, and Page Object Model (POM)**. This project automates key OrangeHRM workflows and demonstrates reusable page objects, test data utilities, environment configuration, and test reporting.

## Tech Stack

- **Language:** TypeScript
- **Automation:** Playwright
- **Test Runner:** Playwright Test
- **Design Pattern:** Page Object Model (POM)
- **Test Data:** Reusable utility functions
- **Environment Management:** dotenv
- **Reporting:** Playwright HTML Reporter and Allure
- **CI/CD:** GitHub Actions

## Project Structure

```text
Playwright-Framework/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── pages/
│   ├── AdminPage.ts
│   ├── LeavePage.ts
│   ├── LoginPage.ts
│   └── PIMPage.ts
│
├── tests/
│   ├── admin-add-delete-job-title.spec.ts
│   ├── leave-add-delete.spec.ts
│   ├── pim-add-search-delete.spec.ts
│   └── pim-add-search-edit-delete.spec.ts
│
├── utils/
│   └── testData.ts
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
└── tsconfig.json
```

## Automated Test Scenarios

The framework currently covers the following end-to-end scenarios on the OrangeHRM demo application:

### 1. PIM – Add, Search, Verify and Delete Employee

- Login to OrangeHRM.
- Navigate to PIM.
- Add a new employee.
- Search for the employee.
- Verify employee details.
- Delete the employee.
- Logout.

### 2. PIM – Add, Search, Edit and Delete Employee

- Login to OrangeHRM.
- Add a new employee.
- Search for the employee.
- Edit employee details.
- Verify updated information.
- Delete the employee.
- Logout.

### 3. Leave – Add, Verify and Delete Leave Type

- Login to OrangeHRM.
- Navigate to Leave → Configure → Leave Types.
- Add a new Leave Type.
- Verify the newly created Leave Type.
- Delete the Leave Type.
- Logout.

### 4. Admin – Add, Verify and Delete Job Title

- Login to OrangeHRM.
- Navigate to Admin → Job → Job Titles.
- Add a new Job Title.
- Verify the newly created Job Title.
- Delete the Job Title.
- Logout.

## Getting Started

### Prerequisites

- Node.js and npm
- Java (required for the Allure CLI)
- Git
- Visual Studio Code (recommended)

### Installation

Clone the repository:

```bash
git clone https://github.com/amritrajone/Playwright-Automation-Framework.git
```

Navigate to the project:

```bash
cd Playwright-Automation-Framework
```

Install dependencies:

```bash
npm ci
```

Install the Playwright browser:

```bash
npx playwright install chromium
```

### Environment Configuration

Create a `.env` file in the project root:

```env
URL=https://opensource-demo.orangehrmlive.com/
USERNAME=your_username
PASSWORD=your_password
```

Replace the placeholder credentials with valid application credentials.

**Note:** The `.env` file is excluded from Git using `.gitignore`. Never commit credentials.

## Execution Commands

Run all tests:

```bash
npx playwright test
```

Run tests with browser visible:

```bash
npx playwright test --headed
```

Run a specific test:

```bash
npx playwright test tests/pim-add-search-delete.spec.ts
```

Run tests in debug mode:

```bash
npx playwright test --debug
```

Open Playwright HTML report:

```bash
npx playwright show-report
```

## Allure Reporting

Generate the Allure report:

```bash
allure generate allure-results --clean -o allure-report
```

Open the report:

```bash
allure open allure-report
```

## Framework Features

- Page Object Model for maintainable and reusable code.
- Centralized environment configuration using dotenv.
- Reusable test data generation.
- Playwright web-first assertions.
- Sequential test execution.
- Chromium browser execution.
- Screenshot, video and trace capture on test failures.
- Playwright HTML and Allure reporting.
- GitHub Actions workflow integration.

## Future Enhancements

- Custom fixtures and reusable test setup.
- Data-driven testing.
- API testing integration.
- Cross-browser execution.
- Enhanced logging and reporting.
- Additional end-to-end scenarios.

## Application Under Test

[OrangeHRM Demo Application](https://opensource-demo.orangehrmlive.com/)

## Author

**Amrit Raj**

QA Automation Engineer

[GitHub Profile](https://github.com/amritrajone)

---

This project is continuously evolving as I explore and implement advanced Playwright automation concepts.
