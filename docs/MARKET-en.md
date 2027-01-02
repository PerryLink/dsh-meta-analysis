# dsh-meta-analysis — Market Details

**One-line summary**: Local pure-arithmetic meta-analysis plugin for DSH providing `ma_pool`, `ma_convert`, and `ma_report` for named effect-size conversions, fixed/random-effects inverse-variance pooling, heterogeneity diagnostics, forest-plot data, and Markdown/SARIF 2.1.0 reports.

![dsh-meta-analysis tool card](assets/dsh-meta-analysis-tool-card-2026-12-13.png)

## Key Highlights

- **Named Effect-Size Conversions (`ma_convert`)**: Supports `OR ⇄ logOR`, `RR ⇄ logRR`, `d ⇄ r`, `d ⇄ OR` (logistic approximation), SMD from two means, and SE back-calculation from reported confidence intervals, tagging every output with its explicit formula name.
- **Fixed & Random-Effects Pooling (`ma_pool`)**: Computes inverse-variance fixed-effect (`w = 1/v`) and DerSimonian–Laird random-effects (`w = 1/(v + τ²)`) estimates alongside CIs, two-sided p-values, per-study weights, and heterogeneity diagnostics (`Q`, `df`, `pQ`, `I²`, `τ²`).
- **Renderer-Agnostic Reporting & Screening (`ma_report`)**: Emits forest-plot row structures, Markdown summaries, SARIF 2.1.0 diagnostic records, and light Egger small-study screening strictly when `k >= 10`.
- **Zero Dependencies, Zero Network, Zero Disk Writes**: Pure local arithmetic with no runtime packages, no outbound HTTP calls, and no writes to `.research-rep` or workspace files.

## Quick Install

```bash
dsh plugin --profile <name> add dsh-research-core dsh-meta-analysis
```

## Key Configuration

| Key | Type | Default | Description |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` | Enable or disable `dsh-meta-analysis`. |
| `model` | `"fixed" \| "random" \| "both"` | `"both"` | Default pooling model for `ma_pool` and `ma_report`. |
| `level` | `number` | `0.95` | Default confidence interval level (e.g., `0.95` for 95% CI). |

See [docs/configuration.md](configuration.md) for the full schema and [docs/family.md](family.md) for DSH Research family interoperability.
