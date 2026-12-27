# dsh-meta-analysis

[English](README-en.md) | 简体中文

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)](package.json)

<!-- automd:compat -->
已验证于 DeepSeek Harness `dsh-v0.4.0-rc.1` · Node `>=24.9.0 <25 || >=26.13.1` · 对等依赖 `dsh-research-core ^0.1.0` · 零运行时依赖
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**4,789**（2026-11-08 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-meta-analysis)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

![dsh-meta-analysis 在 DeepSeek Harness Web UI 中的真实工具结果卡片](docs/assets/dsh-meta-analysis-tool-card-2026-12-13.png)

## 简介

`dsh-meta-analysis` 为 DeepSeek Harness 提供可逐行核验的本地元分析算术能力。它支持具名公式的效应量换算、固定效应与 DerSimonian–Laird 随机效应合并、异质性指标（`Q`、`df`、`pQ`、`I²`、`τ²`）计算、森林图数据与 Markdown / SARIF 2.1.0 报告输出，并在 `k ≥ 10` 时提供轻量 Egger 小样本效应筛查。

## 快速上手

安装本插件及科研基础对等依赖：

```sh
dsh plugin --profile <name> add dsh-research-core dsh-meta-analysis
# macOS / Linux
dsh --profile <name> --dump-config | grep dsh-meta-analysis
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String dsh-meta-analysis
```

安装后在对话中直接试一句：`用 ma_pool 对这组研究的效应量与标准误同时计算固定效应和随机效应合并值，再用 ma_report 生成 Markdown 摘要`（不同尺度可先用 `ma_convert` 换算）。

## 核心能力

- **逆方差效应量合并（`ma_pool`）**：计算固定效应（`w = 1/v`）与 DerSimonian–Laird 随机效应（`w = 1/(v + τ²)`）合并估计、置信区间、p 值、各研究权重及异质性指标（`Q`、`df`、`pQ`、`I²`、`τ²`）。
- **透明效应量换算（`ma_convert`）**：支持 `OR ⇄ logOR`、`RR ⇄ logRR`、`d ⇄ r`、`d ⇄ OR`（logistic 近似）、双均值 SMD 及由置信区间反推标准误，每条结果均标明公式与近似说明。
- **结构化报告（`ma_report`）**：输出渲染器无关的森林图数据行、Markdown 报告与 SARIF 2.1.0 载荷，并在 `k ≥ 10` 时附带 Egger 回归截距筛查提示。

## 工作原理

![dsh-meta-analysis 工作流程图](docs/assets/dsh-meta-analysis-flow-v5-light.svg)

统一到同一分析尺度后的研究数据经 `ma_pool` 计算固定与随机效应合并值及异质性统计量，再由 `ma_report` 格式化为森林图数据、Markdown 与 SARIF 2.1.0，全程在内存中完成，不修改本地文件也不访问网络。

## 命令、工具与界面

- `ma_pool` — 在可配置置信水平（默认 `0.95`）下执行固定、随机或双模型效应量合并。
- `ma_convert` — 执行常用效应量尺度转换及置信区间反推标准误，并附公式标注。
- `ma_report` — 生成森林图数据表、Markdown 报告、SARIF 2.1.0 结果及 `k ≥ 10` 的 Egger 筛查说明。

## 配置

主要配置项为 `enabled`（默认 `true`）、`model`（默认 `"both"`，可选 `"fixed"` / `"random"` / `"both"`）和 `level`（默认 `0.95`）。完整字段与工具参数说明见 [docs/configuration.md](docs/configuration.md)。

## 安全边界、权限与已知限制

- **纯本地算术**：零运行时依赖、零网络请求、零磁盘写入。
- **方法学边界**：要求所有输入研究已统一至同一分析尺度；插件仅负责算术核验，不对原始研究偏倚或缺失数据作方法学裁断。
- **Egger 门槛**：研究数 `k < 10` 时跳过 Egger 检验；即使执行，结果仅作筛查辅助而非发表偏倚证明。

## 兼容性

- **DeepSeek Harness**：`>=0.4.0-rc.1 <0.5.0-0`（已验证于 `dsh-v0.4.0-rc.1`）。
- **Node.js**：`>=24.9.0 <25 || >=26.13.1`（仅 ESM）。
- **对等依赖**：`dsh-research-core ^0.1.0`、`@deepseek-ai/cordis`、`@deepseek-ai/dsh-tools`、`@deepseek-ai/schemastery`。

## 扩展与进阶

- 可与 `dsh-sr-ledger`（系统综述筛选台账）和 `dsh-research-report`（科研证据报告装配）串联使用。
- 可通过 `pnpm run bench:meta` 对接 `dsh-research-bench`（`data/meta`）运行冻结基准回归。

## FAQ

- **为什么报告里没有 Egger 检验结果？** 为避免小样本下功效不足导致的误报，`ma_report` 仅在研究数量 `k ≥ 10` 时运行 Egger 回归截距检验。
- **插件会写入 `.research-rep` 目录吗？** 不会，三个工具均为纯内存算术计算并返回结构化结果。

## 生态与互操作

属于 PerryLink DeepSeek Harness 插件家族。完整插件目录见 [docs/family.md](docs/family.md)。

## 开发与许可证

```sh
pnpm run check
```

基于 [Apache-2.0](LICENSE) 许可发布，安全策略见 [SECURITY.md](SECURITY.md)。

<!-- automd:footer -->
© PerryLink contributors · Apache-2.0
<!-- /automd:footer -->
