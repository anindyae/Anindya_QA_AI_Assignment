const fs = require('fs');
const path = require('path');

const reportPath = path.resolve(__dirname, '..', 'reports', 'json', 'report.json');
const outputPath = path.resolve(__dirname, '..', 'reports', 'html', 'browser-summary.html');

if (!fs.existsSync(reportPath)) {
  console.error(`JSON report not found: ${reportPath}`);
  process.exit(1);
}

const report = JSON.parse(fs.readFileSync(reportPath, 'utf8'));

const byProject = new Map();

const ensureProject = (name) => {
  if (!byProject.has(name)) {
    byProject.set(name, {
      passed: 0,
      failed: 0,
      skipped: 0,
      timedOut: 0,
      flaky: 0,
      other: 0,
      failures: []
    });
  }
  return byProject.get(name);
};

const statusBucket = (status) => {
  if (status === 'passed') return 'passed';
  if (status === 'failed') return 'failed';
  if (status === 'skipped') return 'skipped';
  if (status === 'timedOut') return 'timedOut';
  if (status === 'flaky') return 'flaky';
  return 'other';
};

const walkSuites = (suite, prefix = []) => {
  const nextPrefix = suite.title ? [...prefix, suite.title] : [...prefix];
  if (suite.specs) {
    for (const spec of suite.specs) {
      for (const test of spec.tests || []) {
        const titleParts = [...nextPrefix, spec.title, test.title].filter(Boolean);
        const fullTitle = titleParts.join(' > ');
        for (const result of test.results || []) {
          const projectName = result.projectName || test.projectName || 'unknown';
          const bucket = statusBucket(result.status);
          const project = ensureProject(projectName);
          project[bucket] += 1;
          if (result.status === 'failed' || result.status === 'timedOut') {
            project.failures.push({
              title: fullTitle,
              file: spec.file || '',
              error: (result.error && result.error.message) ? result.error.message : ''
            });
          }
        }
      }
    }
  }
  for (const child of suite.suites || []) {
    walkSuites(child, nextPrefix);
  }
};

walkSuites(report);

const rows = Array.from(byProject.entries()).map(([name, stats]) => {
  return `<tr>
    <td>${name}</td>
    <td>${stats.passed}</td>
    <td>${stats.failed}</td>
    <td>${stats.timedOut}</td>
    <td>${stats.skipped}</td>
    <td>${stats.flaky}</td>
    <td>${stats.other}</td>
  </tr>`;
}).join('\n');

const failureSections = Array.from(byProject.entries()).map(([name, stats]) => {
  if (!stats.failures.length) {
    return `<h3>${name}</h3><p>No failures.</p>`;
  }
  const items = stats.failures.map(f => {
    const error = f.error ? `<pre>${f.error}</pre>` : '';
    return `<li><strong>${f.title}</strong><br/><em>${f.file}</em>${error}</li>`;
  }).join('\n');
  return `<h3>${name}</h3><ul>${items}</ul>`;
}).join('\n');

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <title>Browser Summary Report</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 24px; }
    table { border-collapse: collapse; width: 100%; margin-bottom: 24px; }
    th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
    th { background: #f5f5f5; }
    pre { background: #f8f8f8; padding: 8px; overflow: auto; }
  </style>
</head>
<body>
  <h1>Browser Summary Report</h1>
  <p>Generated from Playwright JSON report.</p>
  <h2>Results by Browser</h2>
  <table>
    <thead>
      <tr>
        <th>Browser</th>
        <th>Passed</th>
        <th>Failed</th>
        <th>Timed Out</th>
        <th>Skipped</th>
        <th>Flaky</th>
        <th>Other</th>
      </tr>
    </thead>
    <tbody>
      ${rows}
    </tbody>
  </table>
  <h2>Failures by Browser</h2>
  ${failureSections}
</body>
</html>`;

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, html, 'utf8');
console.log(`Wrote ${outputPath}`);
