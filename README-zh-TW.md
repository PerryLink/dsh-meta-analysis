# dsh-meta-analysis

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

面向 DSH 的本機純算術統合分析（Meta-Analysis）外掛，提供 `ma_pool`、`ma_convert` 與 `ma_report` 三個工具，支援逆變異數合併、顯式具名效應量轉換、異質性檢定、森林圖資料、Markdown／SARIF 2.1.0 報告，以及在 `k >= 10` 時附帶輕量 Egger 小樣本效應篩查。

![dsh-meta-analysis 工具卡片](docs/assets/dsh-meta-analysis-tool-card-2026-12-13.png)

## 概覽

`dsh-meta-analysis` 在 DSH 研究工作流程中提供三個確定性、零執行期依賴的統計工具：

- **`ma_pool`**：執行固定效應（`w = 1/v`）與 DerSimonian–Laird 隨機效應（`w = 1/(v + τ²)`）逆變異數合併，回傳合併估計值、信賴區間、雙尾 p 值、各研究權重與異質性指標（`Q`、`df`、`pQ`、`I²`、`τ²`）。
- **`ma_convert`**：以顯式具名公式進行效應量與標準誤轉換，涵蓋 `OR ⇄ logOR`、`RR ⇄ logRR`、`d ⇄ r`、`d ⇄ OR`（logistic 近似）、兩組平均數計算 SMD，以及由信賴區間反推標準誤。
- **`ma_report`**：產出與繪圖引擎無關的森林圖列資料、可讀 Markdown 摘要、SARIF 2.1.0 診斷結構，並嚴格於 `k >= 10` 時輸出輕量 Egger 迴歸篩查。

所有計算皆在本機以純 JavaScript 算術執行，零執行期依賴、零網路存取且不寫入磁碟。

## 快速開始

在您的 DSH 設定檔中連同 `dsh-research-core` 一併安裝：

```bash
dsh plugin --profile <name> add dsh-research-core dsh-meta-analysis
```

最小工作流程：

1. 使用 `ma_convert` 將不同研究回報的統計量（如 OR 與 95% 信賴區間，或兩組平均數與標準差）統一至相同效應量與標準誤尺度。
2. 將標準化後的研究清單傳入 `ma_pool`，計算固定效應與 DerSimonian–Laird 隨機效應合併結果及 `Q`、`I²`、`τ²`。
3. 呼叫 `ma_report` 產生森林圖資料列、Markdown 摘要表、SARIF 2.1.0 報告，並在 `k >= 10` 時附帶輕量 Egger 小樣本效應篩查。

## 核心能力

- **固定效應與隨機效應合併**：支援逆變異數固定效應（`w = 1/v`）與 DerSimonian–Laird 隨機效應（`w = 1/(v + τ²)`），並可自訂信賴水準。
- **異質性診斷**：計算 Cochran `Q`、自由度 `df`、`pQ`、Higgins `I²` 與研究間變異數 `τ²`。
- **具名效應量轉換**：所有轉換（`OR ⇄ logOR`、`RR ⇄ logRR`、`d ⇄ r`、`d ⇄ OR`、兩組平均數求 SMD、CI 反推 SE）皆明確標註所用公式名稱，便於稽核。
- **結構化報告輸出**：同時輸出與渲染器解耦的森林圖列資料、Markdown 報告與 SARIF 2.1.0 結果，方便串接自動化審核流程。
- **受門檻保護的小樣本篩查**：僅於 `k >= 10` 時執行輕量 Egger 篩查，避免在研究數過少時產生低檢定力的誤報。

## 工作原理

![dsh-meta-analysis 流程圖](docs/assets/dsh-meta-analysis-flow-v5-light.svg)

1. **統一量綱**：`ma_convert` 將各研究回報數據轉換為一致的效應量與抽樣變異數，並記錄所使用的具名公式。
2. **合併與異質性評估**：`ma_pool` 計算研究權重、合併效應、信賴區間、z/p 統計量與異質性指標（`Q`、`df`、`pQ`、`I²`、`τ²`）。
3. **報表與篩查**：`ma_report` 組裝森林圖資料列、Markdown 表格、SARIF 2.1.0 載荷，以及在 `k >= 10` 時的輕量 Egger 結果。

## 指令、工具與介面

| 工具 | 用途 | 主要輸出 |
| --- | --- | --- |
| `ma_pool` | 固定效應與 DerSimonian–Laird 隨機效應合併 | 合併效應、信賴區間、p 值、權重、`Q`/`df`/`pQ`/`I²`/`τ²` |
| `ma_convert` | 具名效應量與標準誤轉換 | 轉換後效應量、變異數／標準誤、公式識別名稱 |
| `ma_report` | 森林圖資料、Markdown／SARIF 2.1.0 與 Egger（`k >= 10`） | 森林圖列資料、Markdown 摘要、SARIF 2.1.0、Egger 結果 |

## 設定說明

在 DSH 設定檔中進行設定（完整 schema 請見 [docs/configuration.md](docs/configuration.md)）：

| 鍵名 | 型別 | 預設值 | 說明 |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` | 啟用或停用 `dsh-meta-analysis` 外掛。 |
| `model` | `"fixed" \| "random" \| "both"` | `"both"` | `ma_pool` 與 `ma_report` 的預設合併模型。 |
| `level` | `number` | `0.95` | 預設信賴區間水準（例如 `0.95` 代表 95% CI）。 |

## 安全邊界、權限與已知限制

- **零網路與零磁碟寫入**：純本機算術實作，不發出任何外部網路請求，亦不寫入 `.research-rep` 或其他工作區檔案。
- **零執行期依賴**：不含任何第三方執行期套件，降低供應鏈風險。
- **統計範圍限制**：實作逆變異數固定效應、DerSimonian–Laird 隨機效應與 `k >= 10` 輕量 Egger 篩查；不取代專業 R／Stata 套件中的 REML／Paule-Mandel 估計、Hartung–Knapp 校正、多變量或網路統合分析。

## 相容性

- 適用於搭配 `dsh-research-core` 與 Cordis 外掛執行環境（`cordis.patch.yml`）的 DSH。
- 採用 Node.js ESM；透過 `pnpm run check`（型別檢查、Vitest 測試、README 同步檢查、建置、封裝驗證）及對接 `dsh-research-bench`（`data/meta`）的 `pnpm run bench:meta` 驗證。

## 擴充與進階用法

- 在系統性文獻回顧代理流程中，將 `ma_convert` 輸出直接銜接至 `ma_pool` 與 `ma_report`。
- 利用 `ma_report` 產出的 SARIF 2.1.0 報告，在稿件與證據自動化稽核中標記高異質性或小樣本不對稱訊號。
- 執行 `pnpm run bench:meta` 對照 `dsh-research-bench`（`data/meta`）進行本機統計精準度基準測試。

## 常見問題

**為何 Egger 篩查僅在 `k >= 10` 時執行？**  
當納入研究少於 10 篇時，小樣本迴歸檢定的統計檢定力偏低且偽陽性風險上升，因此嚴格以 `k >= 10` 作為門檻。

**`dsh-meta-analysis` 會寫入 `.research-rep` 嗎？**  
不會。三個工具皆為無狀態純算術計算，不會對磁碟寫入或呼叫外部 API。

**隨機效應模型採用何種估計方法？**  
`ma_pool` 採用 DerSimonian–Laird（`DL`）動差法估計（`w = 1/(v + τ²)`）。

## 生態系統與互通性

屬於 DSH Research 外掛家族（詳見 [docs/family.md](docs/family.md)），可與 `dsh-research-core`、`dsh-sr-ledger`（文獻篩選與資料擷取）、`dsh-statcheck`（統計 p 值核對）及 `dsh-manuscript-check`（報告規範檢核）協同運作。

## 開發與授權

- 標準驗證：`pnpm run check`
- 基準測試：`pnpm run bench:meta`
- 更新日誌與安全政策：[CHANGELOG.md](CHANGELOG.md)、[SECURITY.md](SECURITY.md)
- 授權條款：請參閱 [LICENSE](LICENSE) 與 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)
