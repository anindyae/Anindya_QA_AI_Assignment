# AutomationFramework_Anindya

Playwright + TypeScript automation framework for HealthConnect Sanity suite.

Prerequisites
- Node 16+ installed
- Recommend installing Playwright browsers: `npm run install-browsers`
- Base URL configured in `test-data/testData.json` or via `BASE_URL` env var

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
- Test data is externalized in `test-data/testData.json`.
- Add sample file `test-data/sample.pdf` if you want record upload tests to exercise real uploads.
- Cross-browser configured (chromium, firefox, edge). Use `--project=firefox` to run a single browser.
