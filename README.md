HealthConnect QA Assessment
===========================

This workspace contains the Test Plan, Sanity Test Suite, Regression Test Suite, and the Playwright automation framework.

Artifacts
- Test Plan: TestPlan_Anindya.md
- Sanity Suite: SanityTestSuite_Anindya.csv
- Regression Suite: RegressionTestSuite_Anindya.csv
- Automation Framework: AutomationFramework_Anindya/

Automation Framework (Playwright + TypeScript)
--------------------------------------------
Prerequisites
- Node 16+ installed
- Recommend installing Playwright browsers: `npm run install-browsers`

Setup
```
cd AutomationFramework_Anindya
npm install
npm run install-browsers
```

Run tests
- Headless (default):
```
npx playwright test
```
- Headed:
```
npx playwright test --headed
```
- Override base URL:
```
BASE_URL=http://your-app-url npx playwright test
```
- Force headed mode via env:
```
HEADLESS=false npx playwright test
```

Reports
- Consolidated HTML report: AutomationFramework_Anindya/reports/html/index.html
- Use `npx playwright show-report` to open the latest report.

Notes
- Base URL is configured in AutomationFramework_Anindya/test-data/testData.json or via BASE_URL env var.
- Test data is externalized in AutomationFramework_Anindya/test-data/testData.json.
- Add sample file AutomationFramework_Anindya/test-data/sample.pdf if you want record upload tests to exercise real uploads.
- Cross-browser projects: chromium, firefox, edge.
- Use `--project=firefox` to run a single browser.
