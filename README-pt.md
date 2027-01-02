# dsh-meta-analysis

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)](package.json)

<!-- automd:compat -->
Verified on DeepSeek Harness `dsh-v0.4.0-rc.1` · Node `>=24.9.0 <25 || >=26.13.1` · Peer `dsh-research-core ^0.1.0` · Zero runtime dependencies
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Downloads acumulados no npm: **4,789** (2026-11-08 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-meta-analysis); contagem bruta do npm incl. CI/espelhos/bots)
<!-- /automd:npm-downloads -->

![dsh-meta-analysis real tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-meta-analysis-tool-card-2026-12-13.png)

## Visão geral

`dsh-meta-analysis` fornece aritmética local e auditável de meta-análise para DeepSeek Harness. Ele converte tamanhos de efeito com fórmulas nomeadas explicitamente, combina estudos sob modelos de efeitos fixos e efeitos aleatórios de DerSimonian–Laird, relata heterogeneidade (`Q`, `df`, `pQ`, `I²`, `τ²`), produz dados de gráfico de floresta agnósticos ao renderizador junto com relatórios em Markdown e SARIF 2.1.0, e executa um teste leve de triagem de Egger para estudos pequenos quando `k >= 10`.

## Início rápido

Instale o plugin junto com o peer compartilhado do núcleo de pesquisa:

```sh
dsh plugin --profile <name> add dsh-research-core dsh-meta-analysis
dsh --profile <name> --dump-config | grep dsh-meta-analysis
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String dsh-meta-analysis
```

Peça ao agente para converter tamanhos de efeito ou combinar linhas de estudos em uma escala comum usando `ma_convert`, `ma_pool` e `ma_report`.

## Recursos principais

- **Combinação por variância inversa (`ma_pool`)**: Calcula estimativas de efeitos fixos (`w = 1/v`) e efeitos aleatórios de DerSimonian–Laird (`w = 1/(v + τ²)`), intervalos de confiança, valores p, pesos por estudo e estatísticas de heterogeneidade (`Q`, `df`, `pQ`, `I²`, `τ²`).
- **Conversão transparente de tamanho de efeito (`ma_convert`)**: Converte `OR ⇄ logOR`, `RR ⇄ logRR`, `d ⇄ r`, `d ⇄ OR` (aproximação logística), diferença média padronizada (SMD) a partir de duas médias e erro padrão a partir de intervalos de confiança, nomeando a fórmula e qualquer aproximação em cada resultado.
- **Relatórios estruturados (`ma_report`)**: Emite linhas de gráfico de floresta agnósticas ao renderizador, resumos em Markdown, achados SARIF 2.1.0 e um teste de triagem do intercepto de regressão de Egger estritamente quando `k >= 10`.

## Como funciona

![dsh-meta-analysis workflow diagram](docs/assets/dsh-meta-analysis-flow-v5-light.svg)

Estudos alinhados em uma única escala de análise passam por `ma_pool` para calcular efeitos combinados fixos e aleatórios e métricas de heterogeneidade; em seguida, `ma_report` formata o objeto combinado em dados de gráfico de floresta, Markdown e SARIF 2.1.0 sem modificar arquivos locais nem chamar serviços externos.

## Comandos, ferramentas e interface

- `ma_pool` — Combina efeitos de estudos e erros padrão sob o modelo fixo, aleatório ou ambos em um nível de confiança configurável (padrão `0.95`).
- `ma_convert` — Converte escalas comuns de tamanho de efeito e deriva SE a partir de intervalos de confiança com rótulos explícitos de fórmula.
- `ma_report` — Renderiza tabelas de gráfico de floresta, relatórios Markdown, payloads SARIF 2.1.0 e notas de triagem de Egger para `k >= 10`.

## Configuração

Opções principais: `enabled` (`true`), `model` (`"both"` — `"fixed"`, `"random"` ou `"both"`) e `level` (`0.95`). Consulte [docs/configuration.md](docs/configuration.md) para o esquema completo e as tabelas de parâmetros das ferramentas.

## Limites de segurança, permissões e limitações conhecidas

- **Aritmética pura local**: Zero dependências de execução, zero acesso à rede e zero gravações em disco.
- **Escopo metodológico**: A combinação exige que todos os estudos de entrada compartilhem uma única escala de análise; o plugin verifica a aritmética, e não a qualidade, o viés ou dados ausentes dos estudos.
- **Critério de Egger**: A regressão para estudos pequenos é ignorada para `k < 10` e rotulada estritamente como auxílio de triagem.

## Compatibilidade

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (verificado em `dsh-v0.4.0-rc.1`).
- **Node.js**: `>=24.9.0 <25 || >=26.13.1` (somente ESM).
- **Peers**: `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery`.

## Extensões e uso avançado

- Combine com `dsh-sr-ledger` para registros de triagem de revisões sistemáticas e `dsh-research-report` para montar relatórios de evidência selados.
- Execute a suíte sintética congelada de precisão via `pnpm run bench:meta` contra `dsh-research-bench` (`data/meta`).

## Perguntas frequentes

- **Por que o teste de Egger não foi executado?** Por design, `ma_report` só calcula o intercepto de regressão de Egger quando há `k >= 10` estudos presentes para evitar falsos alarmes com baixo poder estatístico.
- **O `dsh-meta-analysis` grava arquivos em `.research-rep`?** Não. Todas as três ferramentas executam aritmética em memória e retornam saídas estruturadas em JSON, Markdown e SARIF.

## Ecossistema e interoperabilidade

Parte da família de plugins PerryLink para DeepSeek Harness. Navegue pelo catálogo completo em [docs/family.md](docs/family.md).

## Desenvolvimento e licença

```sh
pnpm run check
```

Licenciado sob [Apache-2.0](LICENSE). Política de segurança em [SECURITY.md](SECURITY.md).

<!-- automd:footer -->
© PerryLink contributors · Apache-2.0
<!-- /automd:footer -->
