# dsh-meta-analysis

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E24.22.3%20%7C%7C%20%3E%3D26.13.1-339933?style=flat-square&labelColor=2B3245)](package.json)

<!-- automd:compat -->
Verified on DeepSeek Harness `dsh-v0.4.0-rc.1` (adapted for `0.4.1-alpha.1` PTC default mode) · Node `^24.22.3 || >=26.13.1` · Peer `dsh-research-core ^0.1.0` · Zero runtime dependencies
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**4,789**（2026-11-08 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-meta-analysis)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

![dsh-meta-analysis real tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-meta-analysis-tool-card-2026-12-13.png)


### Try This First

> Use `ma_pool` on these study effects and SEs under both fixed and random models, then render a Markdown summary with `ma_report`.

## Overview

`dsh-meta-analysis` provides auditable, local meta-analysis arithmetic for DeepSeek Harness. It converts effect sizes with explicitly named formulas, pools studies under fixed-effect and DerSimonian–Laird random-effects models, reports heterogeneity (`Q`, `df`, `pQ`, `I²`, `τ²`), outputs renderer-agnostic forest-plot data alongside Markdown and SARIF 2.1.0 reports, and runs a light Egger small-study screening test when `k >= 10`.

## Quick Start

Install the plugin alongside the shared research core peer:

```sh
dsh plugin --profile <name> add dsh-research-core dsh-meta-analysis
# macOS / Linux
dsh --profile <name> --dump-config | grep dsh-meta-analysis
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String dsh-meta-analysis
```

Try a first prompt in chat: `Use ma_pool on these study effects and SEs under both fixed and random models, then render a Markdown summary with ma_report` (or convert scales first with `ma_convert`).

## Core Capabilities

- **Inverse-variance pooling (`ma_pool`)**: Computes fixed-effect (`w = 1/v`) and DerSimonian–Laird random-effects (`w = 1/(v + τ²)`) estimates, confidence intervals, p-values, per-study weights, and heterogeneity statistics (`Q`, `df`, `pQ`, `I²`, `τ²`).
- **Transparent effect-size conversion (`ma_convert`)**: Converts `OR ⇄ logOR`, `RR ⇄ logRR`, `d ⇄ r`, `d ⇄ OR` (logistic approximation), standardized mean difference (SMD) from two means, and standard error from confidence intervals, naming the formula and any approximation on every result.
- **Structured reporting (`ma_report`)**: Emits renderer-agnostic forest-plot rows, Markdown summaries, SARIF 2.1.0 findings, and an Egger regression intercept screening test strictly when `k >= 10`.

## How It Works

![dsh-meta-analysis workflow diagram](docs/assets/dsh-meta-analysis-flow-v5-light.svg)

Studies aligned on a single analysis scale pass through `ma_pool` to compute fixed and random pooled effects and heterogeneity metrics; `ma_report` then formats the pooled object into forest-plot data, Markdown, and SARIF 2.1.0 without mutating local files or calling external services.

## Commands, Tools & UI

- `ma_pool` — Pools study effects and standard errors under fixed, random, or both models at a configurable confidence level (default `0.95`).
- `ma_convert` — Converts common effect-size scales and derives SE from confidence intervals with explicit formula labels.
- `ma_report` — Renders forest-plot tables, Markdown reports, SARIF 2.1.0 payloads, and `k >= 10` Egger screening notes.

## Configuration

Key options: `enabled` (`true`), `model` (`"both"` — `"fixed"`, `"random"`, or `"both"`), and `level` (`0.95`). See [docs/configuration.md](docs/configuration.md) for the complete schema and tool parameter tables.

## Security Boundaries, Permissions & Known Limitations

- **Local pure arithmetic**: Zero runtime dependencies, zero network access, and zero disk writes.
- **Methodological scope**: Pooling requires all input studies to share a single analysis scale; the plugin verifies arithmetic rather than study quality, bias, or missingness.
- **Egger gate**: Small-study regression is skipped for `k < 10` and labeled strictly as a screening aid.

## Compatibility

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (verified on `dsh-v0.4.0-rc.1`, adapted for `0.4.1-alpha.1` PTC default mode).
- **Node.js**: `^24.22.3 || >=26.13.1` (ESM only).
- **Peers**: `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery`.

## Extensions & Advanced Usage

- Pair with `dsh-sr-ledger` for systematic-review screening logs and `dsh-research-report` for assembling sealed evidence reports.
- Run the frozen synthetic accuracy suite via `pnpm run bench:meta` against `dsh-research-bench` (`data/meta`).

## FAQ

- **Why did Egger's test not run?** By design, `ma_report` only computes Egger's regression intercept when `k >= 10` studies are present to avoid underpowered false alarms.
- **Does `dsh-meta-analysis` write files to `.research-rep`?** No. All three tools perform in-memory arithmetic and return structured JSON, Markdown, and SARIF outputs.

## Ecosystem & Interoperability

Part of the PerryLink DeepSeek Harness plugin family. Browse the full catalog in [docs/family.md](docs/family.md).

## Development & License

```sh
pnpm run check
```

Licensed under [Apache-2.0](LICENSE). Security policy in [SECURITY.md](SECURITY.md).

<!-- automd:footer -->
© PerryLink contributors · Apache-2.0
<!-- /automd:footer -->

### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。
