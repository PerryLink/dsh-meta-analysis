# dsh-meta-analysis — 市场详情

**一句话定位**：面向 DSH 的本地纯算术 Meta 分析插件，提供 `ma_pool`、`ma_convert` 与 `ma_report` 三个零依赖工具，覆盖效应量换算、逆方差合并、异质性检验、森林图数据与 Markdown/SARIF 2.1.0 报告。

![dsh-meta-analysis 工具卡片](assets/dsh-meta-analysis-tool-card-2026-12-13.png)

## 核心价值

- **显式具名效应量换算（`ma_convert`）**：支持 `OR ⇄ logOR`、`RR ⇄ logRR`、`d ⇄ r`、`d ⇄ OR`（logistic 近似）、两组均值/标准差计算 SMD，以及由置信区间反推标准误，每次输出均标明公式名称。
- **固定与随机效应合并（`ma_pool`）**：实现逆方差固定效应（`w = 1/v`）与 DerSimonian–Laird 随机效应（`w = 1/(v + τ²)`），返回合并效应、置信区间、双尾 p 值、各研究权重及异质性指标（`Q`、`df`、`pQ`、`I²`、`τ²`）。
- **多形态报告与小样本筛查（`ma_report`）**：输出与渲染器解耦的森林图行数据、可读 Markdown 摘要与 SARIF 2.1.0 诊断载荷，并严格仅在 `k >= 10` 时附带轻量 Egger 小样本效应筛查。
- **零依赖、零联网、零落盘**：纯本地 JavaScript 算术实现，无第三方运行时依赖，不访问外部网络，也不写入 `.research-rep` 或工作区文件。

## 快速安装

```bash
dsh plugin --profile <name> add dsh-research-core dsh-meta-analysis
```

## 常用配置项

| 配置键 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` | 是否启用 `dsh-meta-analysis`。 |
| `model` | `"fixed" \| "random" \| "both"` | `"both"` | `ma_pool` 与 `ma_report` 默认合并模型。 |
| `level` | `number` | `0.95` | 默认置信区间水平（如 `0.95` 对应 95% CI）。 |

完整配置见 [docs/configuration.md](configuration.md)，研究家族协同见 [docs/family.md](family.md)。
