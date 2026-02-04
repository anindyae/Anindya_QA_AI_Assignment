Test Plan — HealthConnect
=========================

- Security (basic): Input validation, role-based access checks, JWT token expiry handling.
- Performance (basic): Page load timings for critical pages and API response times for auth/appointments.

2.3 Entry Criteria

- Application reachable at `http://18.142.250.249:5000/` and responsive.
- (Optional) Docker Compose or local start commands produce a running frontend and backend.
- Sanity smoke tests (critical flows) execute successfully.

2.4 Exit Criteria

- All planned Sanity tests pass.
- High-severity defects (P0) are fixed or have accepted mitigations documented.
- Automation tests execute successfully and generate HTML reports with screenshots for failures.
- Browser-grouped summary report generated for chromium, firefox, and edge.
- Landing page (unauthenticated) CTA check included in Sanity suite (S-021).

3. Test Environment
-------------------
3.1 Hardware / Software

- Host: Any modern dev machine or CI runner (Linux/Windows/Mac) with Docker support.
- Browser: Chromium (Chrome), Firefox, Edge (latest stable and one previous major where possible).
- Node.js (if running automation in Node): Node 18.x recommended.
- Test frameworks: Playwright/Cypress/Selenium as chosen by participant.
- DB: SQLite (local file). Tests should either use a disposable DB file or seed/reset between runs.

3.2 Test data requirements

- Seed data for Doctors, Patients, and Appointments will be created via UI self-registration or seed scripts.
- Test data files should be externalized under `AutomationFramework_Anindya/test-data/` in JSON format.
- Sensitive data: No real PHI; use synthetic realistic data. Do not include real credentials in submissions.

3.3 Environment setup details

Recommended quick start (optional, if Docker Compose provided):

```powershell
# Windows PowerShell example
docker-compose up --build
# or for detached
docker-compose up -d --build
```

If running without Docker Compose:

```powershell
cd backend
npm ci
npm run start
cd ../frontend
npm ci
npm run start
```

Database seed/reset (optional, example instruction to include in README):

- Place `healthconnect_seed.sqlite` in `backend/data/` or run `npm run seed` (if seed script provided).
- Automation README must include exact seed/reset commands used for reproducibility.

4. Resource Planning
--------------------
4.1 Roles & responsibilities

- Candidate (Anindya): Test planning, manual test suites, automation framework, execution evidence, and submission.
- Reviewers: Assigned QA lead(s) who will validate deliverables and run the automation if needed.

4.2 Tools and technologies

- Automation: Playwright (TypeScript) or Selenium (Python/Java) — participant choice. Provide package manifest and lockfile.
- Reporting: HTML (Playwright's built-in, Mochawesome, or Allure) and JUnit XML for CI.
- Test case authoring: Excel (.xlsx).
- Version control: Git (if uploading to GitHub, include sample `.github/workflows` optionally).

4.3 Timeline & milestones (3-week plan compressed to one-week assessment)

- Day 1: Explore application, finalize test plan (this document), start Sanity test design.
- Day 2–3: Complete Sanity test cases and begin automation scaffold.
- Day 4–5: Implement minimum 15–20 automated sanity tests and create example reports.
- Day 6: Complete regression test suite drafting and polish artifacts.
- Day 7: Final execution, evidence collection, package deliverables, and submit.

5. Risk Assessment
------------------
5.1 Potential risks

- Live integrations (payments, video) may be unstable or rate-limited.
- Network or host (`18.142.250.249`) temporary downtime.
- Flaky UI selectors causing nondeterministic failures.
- Time constraints (one-week deliverable window).

5.2 Mitigation strategies

- Mock or stub unstable third-party integrations and document the approach.
- Implement robust selectors (data-test-id attributes) and explicit waits; capture screenshots on failure.
- Use DB seeding/reset to ensure consistent test state between runs.
- Prioritize high-value flows; keep scope focused on Sanity automation first.

6. Defect Management
--------------------
6.1 Defect lifecycle

- Detect -> Log -> Triage -> Fix or Mitigate -> Verify -> Close.
- Use a simple CSV or the Excel test suite to link failing cases to defect IDs.

6.2 Severity and priority classification (example mapping)

- Severity: S1 (Blocker), S2 (Major), S3 (Minor), S4 (Trivial).
- Priority: P0 (Immediate), P1 (High), P2 (Medium), P3 (Low).

6.3 Reporting process

- Document defects in `defects.csv` or in the test suite with columns (Defect ID, Summary, Steps to Reproduce, Severity, Priority, Status, Assigned To, Notes).
- Include screenshots and HTML report snippets in the defect record when possible.

Report locations (Automation)
-----------------------------
- Consolidated HTML report: `AutomationFramework_Anindya/reports/html/index.html`
- Browser-grouped summary: `AutomationFramework_Anindya/reports/html/browser-summary.html`

Appendix: Test Data & Commands
------------------------------
- Base URL for tests: `http://18.142.250.249:5000/`
- Recommended seed files and example locations: `backend/data/healthconnect_seed.sqlite` and `testdata/*.json`
- Recommended commands to generate PDF/DOCX from this Markdown (optional):

```powershell
# Using pandoc (if installed)
pandoc TestPlan_Anindya.md -o TestPlan_Anindya.pdf
pandoc TestPlan_Anindya.md -o TestPlan_Anindya.docx
```

