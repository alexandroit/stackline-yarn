'use strict';
const { spawnSync } = require('node:child_process');
const assert = require('node:assert/strict');

// The time-boxed GHSA-g3hv-75wg-m249 exception expired on 2026-12-04: every reported advisory is actionable.
function review(report) {
  const vulnerabilities = report.vulnerabilities;
  if (!vulnerabilities || report.error) throw new Error('npm audit did not return a valid vulnerability report');
  return { ignored: [], actionable: Object.keys(vulnerabilities) };
}

module.exports.review = review;
if (require.main === module) {
if (process.argv.includes('--self-test')) {
  const minimatch = { nodes: ['node_modules/minimatch'], via: [{ url: 'https://github.com/advisories/GHSA-g3hv-75wg-m249' }] };
  assert.deepEqual(review({ vulnerabilities: {} }).actionable, []);
  assert.deepEqual(review({ vulnerabilities: { minimatch, parent: { via: ['minimatch'] } } }).actionable, ['minimatch', 'parent']);
  assert.deepEqual(review({ vulnerabilities: { orphan: { via: ['orphan'] } } }).actionable, ['orphan']);
  assert.throws(() => review({ error: { code: 'ENOTFOUND' } }));
  assert.throws(() => review({}));
  console.log('Reviewed-audit fail-closed checks passed');
} else {
  const result = spawnSync(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['audit', '--json', '--registry=https://registry.npmjs.org/'], { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
  if (result.error || ![0, 1].includes(result.status)) throw result.error || new Error(result.stderr || 'npm audit failed');
  const report = JSON.parse(result.stdout);
  const reviewed = review(report);
  if (reviewed.actionable.length) {
    console.error(JSON.stringify(Object.fromEntries(reviewed.actionable.map(n => [n, report.vulnerabilities[n]])), null, 2));
    process.exitCode = 1;
  } else console.log('No actionable known dependency advisories');
}
}
