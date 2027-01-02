# dsh-meta-analysis

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Local pure-arithmetic meta-analysis plugin for DSH (`ma_pool`, `ma_convert`, `ma_report`) with inverse-variance pooling, named effect-size conversions, heterogeneity metrics, forest-plot data, Markdown/SARIF 2.1.0 reports, and light Egger small-study screening when `k >= 10`.

![dsh-meta-analysis tool card](docs/assets/dsh-meta-analysis-tool-card-2026-12-13.png)

## Overview

`dsh-meta-analysis` provides three deterministic, zero-dependency statistical tools for evidence synthesis inside DSH workflows:

- **`ma_pool`**: Runs fixed-effect (`w = 1/v`) and DerSimonian–Laird random-effects (`w = 1/(v + τ²)`) inverse-variance pooling, returning pooled estimates, confidence intervals, two-sided p-values, per-study weights, and heterogeneity diagnostics (`Q`, `df`, `pQ`, `I²`, `τ²`).
- **`ma_convert`**: Converts effect sizes and variances using explicitly named formulas (`OR ⇄ logOR`, `RR ⇄ logRR`, `d ⇄ r`, `d ⇄ OR` logistic approximation, SMD from two group means, and SE back-calculation from confidence intervals).
- **`ma_report`**: Produces renderer-agnostic forest-plot row structures, readable Markdown summaries, SARIF 2.1.0 diagnostic payloads, and light Egger regression screening strictly when `k >= 10`.

All computation runs locally in pure JavaScript arithmetic with zero runtime dependencies, zero network calls, and zero disk writes.

## Quick Start

Install alongside `dsh-research-core` in your DSH profile:

```bash
dsh plugin --profile <name> add dsh-research-core dsh-meta-analysis
```

Minimal workflow:

1. Use `ma_convert` to normalize heterogeneous study metrics (such as ORs with 95% CIs or two-group means/SDs) onto a common effect-size and standard-error scale.
2. Pass the standardized study list to `ma_pool` to compute fixed-effect and DerSimonian–Laird random-effects estimates plus `Q`, `I²`, and `τ²`.
3. Call `ma_report` to generate forest-plot rows, a Markdown summary table, SARIF 2.1.0 output, and (when `k >= 10`) light Egger small-study screening.

## Core Capabilities

- **Fixed & Random-Effects Pooling**: Inverse-variance fixed-effect pooling (`w = 1/v`) and DerSimonian–Laird random-effects pooling (`w = 1/(v + τ²)`) with configurable confidence levels.
- **Heterogeneity Diagnostics**: Computes Cochran's `Q`, degrees of freedom `df`, `pQ`, Higgins's `I²`, and between-study variance `τ²`.
- **Named Effect-Size Conversions**: Explicit, auditable conversions for `OR ⇄ logOR`, `RR ⇄ logRR`, `d ⇄ r`, `d ⇄ OR` (logistic approximation), SMD from two means, and SE extraction from reported confidence intervals.
- **Structured Reporting**: Outputs renderer-agnostic forest-plot data rows, Markdown reports, and SARIF 2.1.0 findings suitable for CI or evidence-review pipelines.
- **Guarded Small-Study Screening**: Emits light Egger regression screening only when `k >= 10` to avoid underpowered bias flags on tiny study sets.

## How It Works

![dsh-meta-analysis workflow](docs/assets/dsh-meta-analysis-flow-v5-light.svg)

1. **Normalize inputs**: `ma_convert` transforms reported study statistics into unified effect estimates and sampling variances while tagging the exact formula applied.
2. **Pool & diagnose**: `ma_pool` evaluates study weights, pooled effects, confidence intervals, z/p statistics, and heterogeneity indices (`Q`, `df`, `pQ`, `I²`, `τ²`).
3. **Format & screen**: `ma_report` builds forest-plot row objects, Markdown tables, SARIF 2.1.0 records, and conditional Egger screening (`k >= 10`).

## Commands, Tools & UI

| Tool | Purpose | Key Outputs |
| --- | --- | --- |
| `ma_pool` | Fixed-effect & DerSimonian–Laird random-effects pooling | Pooled effect, CI, p-value, weights, `Q`/`df`/`pQ`/`I²`/`τ²` |
| `ma_convert` | Named effect-size and SE conversions | Converted effect, variance/SE, formula identifier |
| `ma_report` | Forest-plot data, Markdown/SARIF 2.1.0 & Egger (`k >= 10`) | Forest-plot rows, Markdown report, SARIF 2.1.0, Egger result |

## Configuration

Configure the plugin in your DSH profile (see [docs/configuration.md](docs/configuration.md) for the complete schema):

| Key | Type | Default | Description |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` | Enable or disable the `dsh-meta-analysis` plugin. |
| `model` | `"fixed" \| "random" \| "both"` | `"both"` | Default pooling model used by `ma_pool` and `ma_report`. |
| `level` | `number` | `0.95` | Default confidence interval level (e.g., `0.95` for 95% CI). |

## Security Boundaries, Permissions & Known Limitations

- **Zero network & zero disk writes**: Pure local arithmetic; makes no outbound network requests and does not write to `.research-rep` or any workspace file.
- **Zero runtime dependencies**: Ships with no third-party runtime packages to minimize supply-chain surface.
- **Statistical scope**: Implements inverse-variance fixed-effect and DerSimonian–Laird random-effects pooling plus light Egger screening (`k >= 10`). It does not replace specialized R/Stata packages for REML/Paule-Mandel estimators, Hartung–Knapp adjustments, multivariate meta-analysis, or network meta-analysis.

## Compatibility

- Designed for DSH with `dsh-research-core` and Cordis plugin runtime (`cordis.patch.yml`).
- Node.js ESM environment; verified via `pnpm run check` (typecheck, Vitest suite, README sync, build, package verification) and `pnpm run bench:meta` against `dsh-research-bench` (`data/meta`).

## Extensions & Advanced Usage

- Combine `ma_convert` outputs directly with `ma_pool` and `ma_report` in multi-step systematic review agents.
- Export SARIF 2.1.0 output from `ma_report` to flag high heterogeneity or small-study asymmetry in automated manuscript and evidence audits.
- Run local statistical accuracy benchmarks via `pnpm run bench:meta` against `dsh-research-bench` (`data/meta`).

## FAQ

**Why does Egger screening only run when `k >= 10`?**  
Small-study regression tests have low power and elevated false-positive rates with fewer than 10 studies; gating on `k >= 10` follows standard systematic review guidance.

**Does `dsh-meta-analysis` write files to `.research-rep`?**  
No. All three tools are pure arithmetic and stateless; they never write to disk or call external APIs.

**Which random-effects estimator is used?**  
`ma_pool` uses the DerSimonian–Laird (`DL`) method-of-moments estimator (`w = 1/(v + τ²)`).

## Ecosystem & Interoperability

Part of the DSH Research plugin family (see [docs/family.md](docs/family.md)): pairs naturally with `dsh-research-core`, `dsh-sr-ledger` (screening and study extraction), `dsh-statcheck` (reported p-value verification), and `dsh-manuscript-check` (reporting checklist audits).

## Development & License

- Standard verification: `pnpm run check`
- Benchmark suite: `pnpm run bench:meta`
- Changelog & security policy: [CHANGELOG.md](CHANGELOG.md), [SECURITY.md](SECURITY.md)
- License: see [LICENSE](LICENSE) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)
