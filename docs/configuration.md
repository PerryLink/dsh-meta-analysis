# Configuration & Tool Reference (`dsh-meta-analysis`)

## Plugin Configuration

| Key | Type | Default | Description |
|---|---|---|---|
| `enabled` | `boolean` | `true` | Set to `false` to disable mounting all tools. |
| `model` | `'fixed' \| 'random' \| 'both'` | `'both'` | Default pooling model reported by `ma_pool` and `ma_report`. |
| `level` | `number` | `0.95` | Default confidence interval level (e.g. `0.95` for 95% CI). |

## Tools

| Tool | Inputs | Outputs |
|---|---|---|
| `ma_pool` | `studies[]` (same analysis scale: effect + SE/variance), optional `model`, `level`, `measure` | Inverse-variance fixed-effect (`w = 1/v`) and DerSimonian–Laird random-effects (`1/(v + τ²)`) pooled estimates, CI, p-value, `Q`, `df`, `pQ`, `I²`, `τ²`, and per-study weights. |
| `ma_convert` | Conversion mode + effect/CI/mean parameters | Effect-size conversions (`OR ⇄ logOR`, `RR ⇄ logRR`, `d ⇄ r`, `d ⇄ OR` logistic approximation, SMD from two means, SE from CI) with named formula and approximation note. |
| `ma_report` | Pooled result object | Renderer-agnostic forest-plot data rows, Markdown report, SARIF 2.1.0 output, and light Egger small-study screening (executed only when `k >= 10`). |

## Runtime & Storage

- Pure local arithmetic with zero runtime dependencies and no disk writes.
- `dsh-research-core` is declared as a family-wide peer dependency.
