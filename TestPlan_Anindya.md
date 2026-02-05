Test Plan — HealthConnect
=========================

1. Introduction & Scope
------------------------
1.1 Application overview

HealthConnect is a telemedicine platform that connects patients and doctors for virtual consultations.
Core capabilities include role-based registration and login, profile management, doctor search,
appointment booking, payments, medical records, and reviews.

1.2 Testing objectives

- Validate critical end-to-end user journeys for Patient and Doctor roles.
- Confirm core business workflows behave correctly across supported browsers.
- Ensure the system is stable and reliable for key flows prior to release.
- Provide actionable test evidence (manual suites + automated execution reports).

1.2.1 Quality goals and success metrics

- 100% pass rate on Sanity automation before submission.
- Regression suite coverage across all key modules (80+ cases).
- No open P0 defects at exit; P1 defects documented with mitigation.
- Test execution time under 10 minutes for automated Sanity suite.

1.3 In-scope features

- Authentication: registration, login, logout, JWT/session handling basics.
- Patient flows: doctor search, profile view, appointment booking, payments, records, ratings/reviews.
- Doctor flows: profile setup, availability, appointment management, consultation fees.
- Cross-browser validation (Chromium/Firefox/Edge) for critical flows.
- Basic security and performance checks for critical pages and APIs.

1.3.1 In-scope user journeys

- Patient registration → login → search doctor → book appointment → payment → review.
- Doctor registration → profile setup → availability → appointment management.
- Patient and Doctor profile edits, including availability slots for doctors.

1.4 Out-of-scope features

- Deep security penetration testing.
- Full performance/load testing at scale.
- Third‑party integrations beyond basic UI validation (e.g., real payment gateways).
- Mobile native app testing (not part of this web scope).

1.4.1 Out-of-scope test types

- Load/stress testing at scale.
- Disaster recovery and failover validation.
- Third‑party provider contract testing.

1.5 Assumptions and constraints

- The public demo environment is available and stable during execution.
- Test data can be created via UI flows or optional seed/reset scripts.
- Test execution should complete in under 10 minutes for the Sanity automation suite.

1.6 Deliverables

- Test Plan (this document).
- Sanity and Regression test suites (Excel).
- Automation framework (Playwright + TypeScript).
- Execution evidence (HTML report, console output if needed).

2. Test Strategy
---------------
2.1 Testing levels

- Unit (out of scope for execution here; assumed covered by dev).
- Integration (API-to-UI validation via key flows).
- System / E2E (primary focus for this assignment).

2.1.1 Level mapping to artifacts

- System/E2E: automated Sanity suite in Playwright.
- Integration: critical workflows across UI and API responses (login, booking, payment).
- Regression: manual suite covering full feature set and risk areas.

2.2 Testing types

- Functional/UI: core user workflows.
- Smoke/Sanity: critical path verification.
- Regression: broad coverage including negative and edge cases.
- Negative testing: invalid inputs, error handling, access control basics.
- Security (basic): input validation, role-based access checks, JWT token expiry handling.
- Performance (basic): page load timings for critical pages and API response times for auth/appointments.
- Compatibility: cross-browser coverage across Chromium, Firefox, and Edge.

2.2.1 Test coverage matrix (high-level)

| Module / Feature | Sanity | Regression | Automation |
| --- | --- | --- | --- |
| Auth (register/login/logout) | Yes | Yes | Yes |
| Patient profile | Yes | Yes | Yes |
| Doctor profile & availability | Yes | Yes | Yes |
| Doctor search & filters | Yes | Yes | Yes |
| Appointment booking | Yes | Yes | Yes |
| Payments (card/UPI/net banking) | Partial | Yes | Partial |
| Medical records | Partial | Yes | Partial |
| Reviews & ratings | Yes | Yes | Yes |
| Access control (basic) | Yes | Yes | Partial |

2.3 Test approach

- Manual suites captured in Excel with detailed steps, data, and expected results.
- Automation implements all Sanity tests using Playwright + TypeScript with POM.
- Test data is externalized to JSON for repeatability and maintainability.
- Each automated test is independent and can run in any order.
- Failures are triaged and linked to test IDs in reports/notes when needed.

2.3.1 Test data strategy

- Synthetic user data for patients and doctors.
- Unique emails and phone numbers per run to avoid collisions.
- Seed data optional for repeatability; otherwise UI self-registration.
- Sensitive data excluded from artifacts.

2.3.2 Automation standards

- Page Object Model for UI interactions.
- Explicit waits; no hard-coded sleeps.
- Assertions at critical checkpoints only.
- Screenshots captured on failure via Playwright.

2.4 Entry Criteria

- Application reachable at `http://18.142.250.249:5000/` and responsive.
- (Optional) Docker Compose or local start commands produce a running frontend and backend.
- Sanity smoke tests (critical flows) execute successfully.

2.4.1 Entry data readiness

- Patient and Doctor test accounts can be created or seed data is available.
- Appointment slots exist for at least one doctor.

2.5 Exit Criteria

- All planned Sanity tests pass.
- High-severity defects (P0) are fixed or have accepted mitigations documented.
- Automation tests execute successfully and generate HTML reports with screenshots for failures.
- Landing page (unauthenticated) CTA check included in Sanity suite (S-021).

2.5.1 Exit reporting

- HTML report generated and stored under `AutomationFramework_Anindya/reports/html/`.
- Summary of failures (if any) mapped to test IDs.

3. Test Environment
-------------------
3.1 Hardware / Software

- Host: Any modern dev machine or CI runner (Linux/Windows/Mac) with Docker support.
- Browser: Chromium (Chrome), Firefox, Edge (latest stable and one previous major where possible).
- Node.js (if running automation in Node): Node 16+ recommended.
- Test frameworks: Playwright/Cypress/Selenium as chosen by participant.
- DB: SQLite (local file). Tests should either use a disposable DB file or seed/reset between runs.

3.1.1 Network and access requirements

- Stable internet connection to reach the hosted app.
- Browser access without restrictive proxy policies.

3.2 Test data requirements

- Seed data for Doctors, Patients, and Appointments will be created via UI self-registration or seed scripts.
- Test data files should be externalized under `AutomationFramework_Anindya/test-data/` in JSON format.
- Sensitive data: No real PHI; use synthetic realistic data. Do not include real credentials in submissions.

3.2.1 Data retention and cleanup

- Use unique emails per run to avoid conflicts.
- If cleanup is needed, delete created users from the app UI.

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

3.4 Browser configuration

- Chromium, Firefox, Edge configured as Playwright projects.
- Headed mode supported for debugging.
- Headless default for CI/fast execution.

4. Resource Planning
--------------------
4.1 Roles & responsibilities

- Candidate (Anindya): Test planning, manual test suites, automation framework, execution evidence, and submission.
- Reviewers: Assigned QA lead(s) who will validate deliverables and run the automation if needed.

4.1.1 Communication and reviews

- Review artifacts for consistency across Test Plan, suites, and automation.
- Resolve comments before final submission.

4.2 Tools and technologies

- Automation: Playwright (TypeScript) or Selenium (Python/Java) — participant choice. Provide package manifest and lockfile.
- Reporting: HTML (Playwright's built-in, Mochawesome, or Allure) and JUnit XML for CI.
- Test case authoring: Excel (.xlsx).
- Version control: Git (if uploading to GitHub, include sample `.github/workflows` optionally).

4.2.1 Tools used in this submission

- Playwright 1.35 (TypeScript).
- Node 16+ with npm.
- Markdown for documentation; DOCX export via Pandoc.

4.3 Timeline & milestones (3-week plan compressed to one-week assessment)

- Day 1: Explore application, finalize test plan (this document), start Sanity test design.
- Day 2–3: Complete Sanity test cases and begin automation scaffold.
- Day 4–5: Implement minimum 15–20 automated sanity tests and create example reports.
- Day 6: Complete regression test suite drafting and polish artifacts.
- Day 7: Final execution, evidence collection, package deliverables, and submit.

4.4 Effort estimates (approx.)

- Test plan + suites: 6–8 hours.
- Automation development: 10–14 hours.
- Stabilization and re-runs: 3–5 hours.

5. Risk Assessment
------------------
5.1 Potential risks

- Live integrations (payments, video) may be unstable or rate-limited.
- Network or host (`18.142.250.249`) temporary downtime.
- Flaky UI selectors causing nondeterministic failures.
- Time constraints (one-week deliverable window).

5.1.1 Additional risks

- UI changes during testing may invalidate selectors.
- Test data collisions due to repeated runs.
- Browser updates causing minor behavior differences.

5.2 Mitigation strategies

- Mock or stub unstable third-party integrations and document the approach.
- Implement robust selectors (data-test-id attributes) and explicit waits; capture screenshots on failure.
- Use DB seeding/reset to ensure consistent test state between runs.
- Prioritize high-value flows; keep scope focused on Sanity automation first.

5.2.1 Contingency plan

- If environment is down, use latest stable evidence and rerun when available.
- If a test is flaky, add robust wait or retry strategy and document the issue.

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

6.4 Defect tracking fields (recommended)

- Defect ID, Title, Module, Severity, Priority, Status, Owner, Environment, Evidence.

6.5 Defect reporting cadence

- Log immediately on discovery; review daily during test execution.

Report locations (Automation)
-----------------------------
- Consolidated HTML report: `AutomationFramework_Anindya/reports/html/index.html`

Traceability (high-level)
-------------------------
- Sanity suite IDs map 1:1 to automated tests in `AutomationFramework_Anindya/tests`.
- Regression suite IDs provide coverage across full application modules.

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

Appendix: Roles and responsibilities matrix
-------------------------------------------

| Role | Responsibility |
| --- | --- |
| Candidate | Plan, design, automate, execute, and package deliverables |
| Reviewer | Validate artifacts, run automation, and provide feedback |

Appendix: Approval and sign-off
-------------------------------

- Test Plan reviewed and approved by QA lead prior to final submission.
- Any deviations from scope are documented in the final notes.

