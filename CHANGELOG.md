# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.24] - 2027-01-02

- Docs: standardize the 11-language READMEs, market docs, and documentation gate.
- Release: patch version bump.

## [0.1.23] - 2026-12-27

- Compatibility: support DeepSeek Harness `0.4.0-rc.1` and Node `>=24.9.0 <25 || >=26.13.1`.

## [0.1.22] - 2026-12-26

- fix(deps): mark dsh-research-core as optional peerDependency

## [0.1.21] - 2026-12-24

- Compatibility: align with DeepSeek Harness 0.4.0-alpha.1 (`dsh-v0.4.0-alpha.1`); refresh devDependencies/toolchain pins, append-only peer/engines clauses, and the five-language README verification stamps.

## [0.1.20] - 2026-12-23

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.1.19] - 2026-12-22

- Migrate peer/dev dependency from scoped `@perrylink/dsh-research-core` to bare `dsh-research-core`.

## [0.1.18] - 2026-12-21

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.1.17] - 2026-12-20

- Add v2 modules, tests and main-entry wiring.

## [0.1.16] - 2026-12-18

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.4 and refresh the README verification stamps; devDependencies/toolchain pins are aligned to 0.3.0-rc.4 (engines.dsh/peers only append >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.15] - 2026-12-15

### Fixed

- Align release commit with the corrected 0.1.14 changelog; no functional changes.

## [0.1.14] - 2026-12-15

### Fixed

- Security, correctness, documentation, and DSH 0.3.x compatibility fixes from the 2026-12-14 audit; peer dependencies aligned to the 0.3 line.
## [0.1.13] - 2026-12-13

### Changed

- Docs: the five-language README hero is now a **real tool-result-card screenshot** instead of an illustrative banner — `docs/assets/dsh-meta-analysis-tool-card-2026-12-13.png`, captured with Playwright from the live DeepSeek Harness `dsh-v0.3.0-rc.1` Web UI rendering a fixture session whose tool results are this plugin's genuine `ma_report` output. The repository ships no samples/quickstart. The tool input is the three-study pooling fixture that lives inline in the repo's own test test/meta.spec.ts (extracted verbatim; A/B/C effects 0.2/0.4/0.6, SE 0.1) and the ma_report input is the real ma_pool result. The output is the tool's genuine render() text. `capture.json` (new) and `screenshots.json` (new) record the capture as `real: true` with `input_constructed: true` together with the session fixture, generation command, selectors, assertions and sha256. README version lines synced to 0.1.13; `src/version.ts` bumped with `package.json`. Generated banner/flow/demo images stay in docs/assets as illustrative mockups. No code/API change.

## [0.1.12] - 2026-12-13

### Fixed

- Docs: removed a duplicated compatibility section and a reference to a non-existent `docs/compatibility.md` (five-language parity).
- Docs: sync the five-language README version lines with `package.json` (0.1.12); `README.md` still said 0.1.10 and the four translations had no version line.

## [0.1.11] - 2026-12-13

### Changed

- Docs structure: added the canonical PerryLink family table where missing, made relative image URLs absolute (raw.githubusercontent.com), and added a compatibility section where absent. No code/API change.

## [0.1.10] - 2026-12-13

### Changed

- Image assets are now labelled as **Illustrative mockup** (frames rendered from real command output, not screenshots): README captions/alt text were corrected, and `capture.json`/`screenshots.json` record the illustrative flag. No code/API change.

## [0.1.9] - 2026-12-13

### Changed

- README language filenames switched from `README.<lang>.md` to `README-<lang>.md` so the npm package page selects `README.md` (npm takes the alphabetically last `README*` file). Five-language switch links, `package.json#files`, and packaging checks were updated accordingly. No code/API change.

## [0.1.8] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-rc.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.7] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-alpha.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-alpha.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.6] - 2026-12-05

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.4 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

## [0.1.5] - 2026-11-22

### Changed

- Marketplace display metadata: icon, localized title/description, author.

## [0.1.4] - 2026-11-22

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.1 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

## [0.1.3] - 2026-11-18

### Added

- Deterministic 20-case synthetic meta-analysis benchmark: `bench/run-meta.mjs`,
  the `bench:meta` script, and committed `bench/results-meta.json` /
  `bench/results-meta.md`. The expected values are an independent closed-form
  implementation in the dsh-research-bench generator, not plugin output.
- A double-precision normal-quantile test.

### Fixed

- `normalQuantile` now uses Wichura's AS 241 (PPND16) instead of Acklam's
  rational approximation: Φ⁻¹(0.975) is accurate to ~1e-16 instead of
  ~1.6e-9. The benchmark's CI-derived SEs had amplified the old error into
  I² deviations of 1.12e-9 on two cases; the maximum is now 2.2e-16.

## [0.1.2] - 2026-11-08

### Fixed

- `normalQuantile` now uses Wichura AS 241 (PPND16) instead of the Acklam approximation; the 95% critical value matches 1.959963984540054 to double precision, which the new 20-case benchmark checks to 1e-9 (I²) and 1e-6 (Q, τ²).
- Added the deterministic 20-case meta-analysis benchmark (`pnpm run bench:meta`) and documented the measured maximum absolute errors.

## [0.1.1] - 2026-11-08

### Changed

- Release-engineering refresh: CHANGELOG accuracy, package metadata and authors; no runtime changes.

## [0.1.0] - 2026-11-08

### Fixed

- `level` is now applied to the pooled and per-study confidence intervals. It
  was accepted (and exposed in config) but the critical value was hard-coded to
  the 95% value, so a `level` other than 0.95 silently produced 95% intervals.
- `ma_report` rejects a malformed `result` payload with `INVALID_INPUT` instead
  of letting a `TypeError` escape the tool boundary.
- Invalid study objects, models and confidence levels raise `RangeError` and are
  reported as `INVALID_INPUT` by the tools. A study CI must be centred on the
  effect (it is required to be symmetric on the analysis scale), and CI bounds
  must be finite.

### Added

- Tests for the requested confidence level, invalid models/levels/studies,
  malformed `ma_report` payloads and the function-plugin mount contract (21
  tests total).

First release: meta-analysis arithmetic.

### Added

- `ma_pool`: fixed-effect and DerSimonian–Laird random-effects pooling with
  95% CIs, Q/df/p, I², τ², per-study weights and warnings; SE may be supplied
  directly or derived from a symmetric CI (a disagreement > 5% is rejected).
- `ma_convert`: OR/RR log conversion with CI-derived SE, d⇄r, d⇄OR (logistic
  approximation), SMD from two means, and SE from a CI — each with the formula
  it used.
- `ma_report`: forest-plot data plus Markdown and SARIF 2.1.0.
- Egger test at k ≥ 10, labelled a screening aid.
- Dependency-free χ²/t/Φ⁻¹ special functions with documented accuracy.
- 16 tests including hand-calculated pooled estimates.

### Notes

- No REML/Paule–Mandel, meta-regression, subgroup automation, trim-and-fill or
  plots.
- Pure arithmetic: no files are written, so there is no REP record.
