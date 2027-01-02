# dsh-meta-analysis

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

DSH 向けのローカル純算術メタアナリシスプラグインです。`ma_pool`・`ma_convert`・`ma_report` の 3 つのツールを備え、逆分散プーリング、明示的な公式名付きの効果量変換、異質性指標、フォレストプロット用データ、Markdown／SARIF 2.1.0 レポート、および `k >= 10` 条件での軽量 Egger 小規模研究効果スクリーニングを提供します。

![dsh-meta-analysis ツールカード](docs/assets/dsh-meta-analysis-tool-card-2026-12-13.png)

## 概要

`dsh-meta-analysis` は、DSH の研究ワークフロー向けに決定的かつ実行時依存関係ゼロの 3 つの統計ツールを提供します。

- **`ma_pool`**：固定効果モデル（`w = 1/v`）と DerSimonian–Laird 変量効果モデル（`w = 1/(v + τ²)`）による逆分散プーリングを実行し、統合推定値、信頼区間、両側 p 値、各研究の重み、異質性指標（`Q`、`df`、`pQ`、`I²`、`τ²`）を返します。
- **`ma_convert`**：明示的に命名された公式で効果量と分散を変換します（`OR ⇄ logOR`、`RR ⇄ logRR`、`d ⇄ r`、`d ⇄ OR` ロジスティック近似、2 群平均からの SMD、信頼区間からの SE 逆算）。
- **`ma_report`**：描画エンジン非依存のフォレストプロット行データ、Markdown 要約、SARIF 2.1.0 診断出力を生成し、`k >= 10` の場合に限り軽量 Egger 回帰スクリーニングを付与します。

すべての計算はローカルの純粋な JavaScript 算術のみで完結し、実行時依存関係ゼロ、ネットワーク通信ゼロ、ディスク書き込みゼロで動作します。

## クイックスタート

DSH プロファイルに `dsh-research-core` とあわせてインストールします。

```bash
dsh plugin --profile <name> add dsh-research-core dsh-meta-analysis
```

最小ワークフロー：

1. `ma_convert` で各研究の異なる報告指標（OR と 95% CI、2 群の平均・標準偏差など）を共通の効果量と標準誤差スケールへ揃えます。
2. 標準化した研究リストを `ma_pool` に渡し、固定効果および DerSimonian–Laird 変量効果の統合値と `Q`・`I²`・`τ²` を算出します。
3. `ma_report` を呼び出し、フォレストプロット行データ、Markdown 要約表、SARIF 2.1.0 出力、および `k >= 10` 時の軽量 Egger スクリーニングを生成します。

## 主な機能

- **固定効果・変量効果プーリング**：逆分散固定効果（`w = 1/v`）と DerSimonian–Laird 変量効果（`w = 1/(v + τ²)`）を任意の信頼水準で算出します。
- **異質性診断**：Cochran の `Q`、自由度 `df`、`pQ`、Higgins の `I²`、研究間分散 `τ²` を計算します。
- **公式名付き効果量変換**：`OR ⇄ logOR`、`RR ⇄ logRR`、`d ⇄ r`、`d ⇄ OR`（ロジスティック近似）、2 群平均からの SMD、信頼区間からの SE 逆算を監査可能な公式名付きで実行します。
- **構造化レポート**：描画ライブラリ非依存のフォレストプロット行データ、Markdown レポート、SARIF 2.1.0 出力を提供します。
- **条件付き小規模研究スクリーニング**：研究数不足による誤検出を避けるため、`k >= 10` の場合にのみ軽量 Egger スクリーニングを出力します。

## 仕組み

![dsh-meta-analysis 処理フロー](docs/assets/dsh-meta-analysis-flow-v5-light.svg)

1. **入力の正規化**：`ma_convert` が研究統計量を統一された効果量と標本分散へ変換し、使用した公式名を記録します。
2. **統合と異質性評価**：`ma_pool` が重み、統合効果、信頼区間、z/p 統計量、異質性指標（`Q`・`df`・`pQ`・`I²`・`τ²`）を算出します。
3. **レポートとスクリーニング**：`ma_report` がフォレストプロット行、Markdown 表、SARIF 2.1.0 レコード、および `k >= 10` 時の Egger 結果を組み立てます。

## コマンド・ツール・UI

| ツール | 用途 | 主な出力 |
| --- | --- | --- |
| `ma_pool` | 固定効果および DerSimonian–Laird 変量効果プーリング | 統合効果、信頼区間、p 値、重み、`Q`/`df`/`pQ`/`I²`/`τ²` |
| `ma_convert` | 公式名付きの効果量・SE 変換 | 変換後の効果量、分散／SE、公式識別名 |
| `ma_report` | フォレストプロット行、Markdown／SARIF 2.1.0、Egger（`k >= 10`） | フォレストプロット行、Markdown 要約、SARIF 2.1.0、Egger 結果 |

## 設定

DSH プロファイルで以下を設定できます（完全なスキーマは [docs/configuration.md](docs/configuration.md) を参照）。

| キー | 型 | 既定値 | 説明 |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` | `dsh-meta-analysis` プラグインの有効／無効を切り替えます。 |
| `model` | `"fixed" \| "random" \| "both"` | `"both"` | `ma_pool` と `ma_report` で既定使用するプーリングモデル。 |
| `level` | `number` | `0.95` | 既定の信頼区間水準（例：`0.95` で 95% CI）。 |

## セキュリティ境界・権限・既知の制限

- **ネットワーク通信ゼロ・ディスク書き込みゼロ**：純粋なローカル算術のみで動作し、外部通信や `.research-rep` 等へのファイル書き込みを一切行いません。
- **実行時依存関係ゼロ**：サードパーティの実行時パッケージを持たず、サプライチェーン上の攻撃面を抑えます。
- **統計的適用範囲**：逆分散固定効果・DerSimonian–Laird 変量効果および `k >= 10` の軽量 Egger スクリーニングを対象とします。REML／Paule-Mandel 推定、Hartung–Knapp 補正、多変量またはネットワークメタアナリシスには専門の R／Stata パッケージをご利用ください。

## 互換性

- `dsh-research-core` および Cordis プラグインランタイム（`cordis.patch.yml`）を備えた DSH 向け。
- Node.js ESM 環境で動作し、`pnpm run check`（型チェック、Vitest、README 同期、ビルド、パッケージ検証）および `dsh-research-bench`（`data/meta`）に対する `pnpm run bench:meta` で検証されています。

## 拡張と高度な使い方

- システマティックレビュー支援エージェント内で `ma_convert` の出力を直接 `ma_pool`・`ma_report` へ連結できます。
- `ma_report` の SARIF 2.1.0 出力を自動査読・エビデンス監査パイプラインへ取り込み、高異質性や小規模研究の非対称性を検出できます。
- `pnpm run bench:meta` により `dsh-research-bench`（`data/meta`）に対するローカル精度ベンチマークを実行できます。

## よくある質問

**なぜ Egger スクリーニングは `k >= 10` のときだけ実行されるのですか？**  
研究数が 10 未満では小規模研究回帰検定の検出力が低く偽陽性が増えるため、標準的なシステマティックレビュー指針に従い `k >= 10` を厳格な条件としています。

**`dsh-meta-analysis` は `.research-rep` にファイルを書き込みますか？**  
いいえ。3 つのツールはすべてステートレスな純算術であり、ディスク書き込みや外部 API 呼び出しは行いません。

**変量効果モデルにはどの推定法が使われていますか？**  
`ma_pool` は DerSimonian–Laird（`DL`）モーメント法（`w = 1/(v + τ²)`）を採用しています。

## エコシステムと相互運用性

DSH Research プラグインファミリーの一部です（詳細は [docs/family.md](docs/family.md) を参照）。`dsh-research-core`、`dsh-sr-ledger`（スクリーニング・データ抽出）、`dsh-statcheck`（報告 p 値検証）、`dsh-manuscript-check`（報告ガイドライン点検）と自然に連携します。

## 開発とライセンス

- 標準検証：`pnpm run check`
- ベンチマーク：`pnpm run bench:meta`
- 変更履歴とセキュリティポリシー：[CHANGELOG.md](CHANGELOG.md)、[SECURITY.md](SECURITY.md)
- ライセンス：[LICENSE](LICENSE) および [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) を参照してください。
