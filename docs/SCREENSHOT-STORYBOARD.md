# dsh-meta-analysis Screenshot Storyboard

Purpose: Capture clean, sanitized, market-ready visuals for `dsh-meta-analysis` showing real tool outputs across effect-size conversion, inverse-variance pooling, and forest-plot / SARIF 2.1.0 reporting.

## Shot List

1. **Shot 1 — Tool Overview & Conversion (`ma_convert`)**
   - **Viewport**: 1440x900 light theme, sanitized sample studies (synthetic trial labels `Study A`–`Study J`).
   - **Focus**: Input OR + 95% CI and two-group mean/SD rows converted via `ma_convert`, highlighting explicit formula identifiers (`OR_to_logOR`, `SE_from_CI`, `SMD_from_means`).
   - **Existing Asset Reference**: `docs/assets/dsh-meta-analysis-tool-card-2026-12-13.png`

2. **Shot 2 — Fixed & Random-Effects Pooling (`ma_pool`)**
   - **Viewport**: 1440x900 light theme.
   - **Focus**: Side-by-side fixed-effect (`w = 1/v`) and DerSimonian–Laird random-effects (`w = 1/(v + τ²)`) summary table showing pooled effect, 95% CI, p-value, weights, and heterogeneity metrics (`Q`, `df`, `pQ`, `I²`, `τ²`).

3. **Shot 3 — Forest-Plot Data, Markdown & Egger Gate (`ma_report`)**
   - **Viewport**: 1440x900 light theme.
   - **Focus**: Renderer-agnostic forest-plot row payload, Markdown summary table, SARIF 2.1.0 snippet, and conditional Egger screening badge showing `k >= 10` active vs. `k < 10` skipped.
   - **Existing Asset Reference**: `docs/assets/dsh-meta-analysis-flow-v5-light.svg`

## Sanitization Checklist

- Use only synthetic study names and anonymized numeric datasets (e.g., `dsh-research-bench` `data/meta` fixtures).
- Remove local paths, user profile names, tokens, and timestamps outside the figure legend.
- Verify crisp typography and sufficient contrast at 1440x900 and 1280x640 (`docs/social-preview.png`).
