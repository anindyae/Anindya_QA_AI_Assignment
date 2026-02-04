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
- Node.js 18+ and npm installed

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

Reports
- Consolidated HTML report: AutomationFramework_Anindya/reports/html/index.html
- Browser-grouped summary: AutomationFramework_Anindya/reports/html/browser-summary.html

Notes
- Base URL is configured in AutomationFramework_Anindya/test-data/testData.json or via BASE_URL env var.
- Cross-browser projects: chromium, firefox, edge.
