# dsh-meta-analysis

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

DSH용 로컬 순수 산술 메타분석(Meta-Analysis) 플러그인입니다. `ma_pool`, `ma_convert`, `ma_report` 3개 도구를 통해 역분산 통합, 공식명이 명시된 효과크기 변환, 이질성 지표, 포레스트 플롯 데이터, Markdown/SARIF 2.1.0 보고서, 그리고 `k >= 10` 조건에서의 경량 Egger 소규모 연구 효과 선별 검정을 제공합니다.

![dsh-meta-analysis 도구 카드](docs/assets/dsh-meta-analysis-tool-card-2026-12-13.png)

## 개요

`dsh-meta-analysis`는 DSH 연구 워크플로를 위해 결정론적이고 런타임 의존성이 없는 3개의 통계 도구를 제공합니다.

- **`ma_pool`**: 고정효과(`w = 1/v`) 및 DerSimonian–Laird 무선효과(`w = 1/(v + τ²)`) 역분산 통합을 수행하여 통합 추정치, 신뢰구간, 양측 p-값, 연구별 가중치 및 이질성 지표(`Q`, `df`, `pQ`, `I²`, `τ²`)를 반환합니다.
- **`ma_convert`**: 명시된 공식으로 효과크기와 분산을 변환합니다(`OR ⇄ logOR`, `RR ⇄ logRR`, `d ⇄ r`, `d ⇄ OR` 로지스틱 근사, 두 집단 평균 기반 SMD, 신뢰구간으로부터 SE 역산).
- **`ma_report`**: 렌더러 독립적인 포레스트 플롯 행 데이터, Markdown 요약, SARIF 2.1.0 진단 결과를 생성하며 `k >= 10`일 때만 경량 Egger 회귀 선별 검정을 포함합니다.

모든 연산은 로컬 순수 JavaScript 산술로 수행되며 런타임 의존성, 네트워크 호출, 디스크 쓰기가 전혀 없습니다.

## 빠른 시작

DSH 프로필에 `dsh-research-core`와 함께 설치하세요.

```bash
dsh plugin --profile <name> add dsh-research-core dsh-meta-analysis
```

최소 워크플로:

1. `ma_convert`로 서로 다른 연구 지표(OR 및 95% CI, 두 집단 평균/표준편차 등)를 동일한 효과크기와 표준오차 척도로 정규화합니다.
2. 표준화된 연구 목록을 `ma_pool`에 전달하여 고정효과 및 DerSimonian–Laird 무선효과 통합치와 `Q`, `I²`, `τ²`를 계산합니다.
3. `ma_report`를 호출하여 포레스트 플롯 행 데이터, Markdown 요약표, SARIF 2.1.0 출력 및(`k >= 10` 시) 경량 Egger 선별 결과를 생성합니다.

## 핵심 기능

- **고정·무선효과 통합**: 역분산 고정효과(`w = 1/v`)와 DerSimonian–Laird 무선효과(`w = 1/(v + τ²)`)를 사용자 지정 신뢰수준으로 계산합니다.
- **이질성 진단**: Cochran `Q`, 자유도 `df`, `pQ`, Higgins `I²`, 연구 간 분산 `τ²`를 산출합니다.
- **공식명 명시 효과크기 변환**: `OR ⇄ logOR`, `RR ⇄ logRR`, `d ⇄ r`, `d ⇄ OR`(로지스틱 근사), 두 평균 기반 SMD, 신뢰구간 기반 SE 역산을 감사 가능한 공식명과 함께 제공합니다.
- **구조화 보고서**: 렌더러 독립적 포레스트 플롯 행, Markdown 보고서, SARIF 2.1.0 진단 출력을 지원합니다.
- **임계값 기반 소규모 연구 선별**: 연구 수가 적을 때의 위양성을 피하기 위해 `k >= 10`일 때만 경량 Egger 선별 검정을 실행합니다.

## 작동 방식

![dsh-meta-analysis 워크플로](docs/assets/dsh-meta-analysis-flow-v5-light.svg)

1. **입력 정규화**: `ma_convert`가 보고된 연구 통계량을 통일된 효과크기와 표본분산으로 변환하고 적용된 공식명을 기록합니다.
2. **통합 및 이질성 평가**: `ma_pool`이 가중치, 통합 효과, 신뢰구간, z/p 통계량, 이질성 지표(`Q`, `df`, `pQ`, `I²`, `τ²`)를 계산합니다.
3. **보고서 및 선별**: `ma_report`가 포레스트 플롯 행, Markdown 표, SARIF 2.1.0 레코드 및(`k >= 10` 시) Egger 결과를 구성합니다.

## 명령어, 도구 및 UI

| 도구 | 용도 | 주요 출력 |
| --- | --- | --- |
| `ma_pool` | 고정효과 및 DerSimonian–Laird 무선효과 통합 | 통합 효과, 신뢰구간, p-값, 가중치, `Q`/`df`/`pQ`/`I²`/`τ²` |
| `ma_convert` | 공식명 기반 효과크기·SE 변환 | 변환된 효과크기, 분산/SE, 공식 식별자 |
| `ma_report` | 포레스트 플롯 데이터, Markdown/SARIF 2.1.0, Egger(`k >= 10`) | 포레스트 플롯 행, Markdown 요약, SARIF 2.1.0, Egger 결과 |

## 설정

DSH 프로필에서 플러그인을 설정할 수 있습니다(전체 스키마는 [docs/configuration.md](docs/configuration.md) 참조).

| 키 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` | `dsh-meta-analysis` 플러그인 활성화 여부. |
| `model` | `"fixed" \| "random" \| "both"` | `"both"` | `ma_pool` 및 `ma_report`의 기본 통합 모델. |
| `level` | `number` | `0.95` | 기본 신뢰구간 수준(예: `0.95`는 95% CI). |

## 보안 경계, 권한 및 알려진 제한사항

- **네트워크 및 디스크 쓰기 없음**: 순수 로컬 산술로 동작하며 외부 네트워크 요청을 보내지 않고 `.research-rep` 등 어떤 파일에도 쓰지 않습니다.
- **런타임 의존성 제로**: 서드파티 런타임 패키지가 없어 공급망 노출을 최소화합니다.
- **통계 범위**: 역분산 고정효과, DerSimonian–Laird 무선효과 및 `k >= 10` 경량 Egger 선별 검정을 구현합니다. REML/Paule-Mandel 추정, Hartung–Knapp 보정, 다변량 또는 네트워크 메타분석은 전문 R/Stata 패키지를 사용하세요.

## 호환성

- `dsh-research-core` 및 Cordis 플러그인 런타임(`cordis.patch.yml`) 기반 DSH용으로 설계되었습니다.
- Node.js ESM 환경에서 동작하며 `pnpm run check`(타입 검사, Vitest, README 동기화, 빌드, 패키지 검증)와 `dsh-research-bench`(`data/meta`) 대상 `pnpm run bench:meta`로 검증됩니다.

## 확장 및 고급 사용법

- 체계적 문헌고찰 에이전트 파이프라인에서 `ma_convert` 출력을 `ma_pool`과 `ma_report`로 직접 연결할 수 있습니다.
- `ma_report`의 SARIF 2.1.0 출력을 자동 원고/근거 감사 파이프라인에 연동해 높은 이질성이나 소규모 연구 비대칭을 표시할 수 있습니다.
- `pnpm run bench:meta`를 실행해 `dsh-research-bench`(`data/meta`) 기준 통계 정확도 벤치마크를 점검할 수 있습니다.

## 자주 묻는 질문

**Egger 선별 검정이 왜 `k >= 10`일 때만 실행되나요?**  
연구 수가 10편 미만이면 소규모 연구 회귀 검정의 검정력이 낮고 위양성 위험이 높아지므로 표준 체계적 문헌고찰 지침에 따라 `k >= 10`을 엄격히 적용합니다.

**`dsh-meta-analysis`가 `.research-rep`에 파일을 쓰나요?**  
아니요. 세 도구 모두 무상태 순수 산술 도구이며 디스크 쓰기나 외부 API 호출을 수행하지 않습니다.

**무선효과 모델에는 어떤 추정량이 사용되나요?**  
`ma_pool`은 DerSimonian–Laird(`DL`) 적률 추정량(`w = 1/(v + τ²)`)을 사용합니다.

## 생태계 및 상호운용성

DSH Research 플러그인 패밀리의 일부입니다(자세한 내용은 [docs/family.md](docs/family.md) 참조). `dsh-research-core`, `dsh-sr-ledger`(선별 및 데이터 추출), `dsh-statcheck`(보고된 p-값 검증), `dsh-manuscript-check`(보고 지침 점검)와 자연스럽게 연계됩니다.

## 개발 및 라이선스

- 표준 검증: `pnpm run check`
- 벤치마크: `pnpm run bench:meta`
- 변경 이력 및 보안 정책: [CHANGELOG.md](CHANGELOG.md), [SECURITY.md](SECURITY.md)
- 라이선스: [LICENSE](LICENSE) 및 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) 참조
