# Changelog

## 1.0.5 - 2026-12-18

- Runtime `glob` moved from 7.2.3 to 15.0.8 (CVE-2026-144291), keeping glob 7 matching semantics for workspace patterns (case-sensitive, sorted results), and `rimraf` 2 was removed: recursive removal now uses `fs.promises.rm` with the same retry behavior. Consumer installs report 0 `npm audit` findings.
- Development dependencies moved to fixed releases: `cross-spawn` 7.1.2 (CVE-2026-137197, CVE-2026-137198), `glob` 15.0.8 (CVE-2026-137196, CVE-2026-144291), `minimatch` 11.0.18 (CVE-2026-140006, CVE-2026-140008), `terser` 5.51.4 (CVE-2026-140012).
- The historical upstream integration harness under `packages/pkg-tests` (not run by CI and not published) keeps its original `yarn.lock` files; they are not part of any install of this package.
- CI and release builds run on the Node.js 24.24.0 security release (Node.js 22 and 26 lanes moved to 22.24.0 and 26.15.1 where tested).
- `npm audit` of the development install reports 0 vulnerabilities (previously 14).

## 1.0.4 - 2026-11-04

- Correct the current package version and installation examples in the published README.
- Reject stale README version claims in the packed artifact before npm publication.

## 1.0.3

- Replace Jest configuration's vulnerable deepmerge with @stackline/deepmerge 1.1.0 through a parent-scoped override; verify real mergeConfig compatibility and prototype-poisoning protection.

- Refresh locked dependencies and constrain affected modern glob/minimatch versions.
- Use patched Node.js in CI and publication, and record raw audit findings separately from the reviewed registry-cache false positive.

## 1.0.0

- Fork Yarn Classic 1.22.22 with upstream Git history, BSD license and notices.
- Require Node >=20.19 and rebuild project code with Webpack 5/Babel 7. Declare
  all third-party runtime dependencies externally; reject hidden bundled dependencies.
- Replace request with its compatible maintained @cypress/request implementation;
  update tar-fs, ssri, micromatch, normalize-url, uuid and inquirer.
- Preserve Classic nohoist trailing-glob behavior with strictSlashes, CLI pattern
  alternation with an explicit group, and invalid-integrity repair under ssri 12.
- Preserve local archive file paths in Node 24 extraction diagnostics.
- Modernize Jest APIs, isolate operator npm configuration, run concurrent legacy
  cases serially, renew expired test TLS certificates and exercise real HTTP retry/TLS.
- Test the CLI with actual HTTP installation, integrity, offline frozen-lockfile
  reinstallation, paths/arguments containing spaces, and malicious archive rejection.
- Publish only the reviewed CI archive after CI, full audit and CodeQL checks;
  verify direct/aliased installations, signatures, provenance and immutable assets.
