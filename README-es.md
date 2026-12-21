<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-meta-analysis/main/docs/assets/dsh-meta-analysis-tool-card-2026-12-13.png" width="100%" alt="Tarjeta real del resultado de dsh-meta-analysis: la llamada ma_report expandida en la interfaz web de DeepSeek Harness, con sus argumentos de entrada y la salida real de la herramienta">

<sub>Captura real (2026-12-13, DSH <code>dsh-v0.3.0-rc.1</code>): representación de la interfaz web del resultado de <code>ma_report</code> — la entrada es el fixture sintético de tres estudios de `test/meta.spec.ts` del repositorio, y la salida es el resultado de pooling calculado de verdad por la herramienta (k=3, efecto fijo/aleatorio 0.400, Q=8, I²=75.0%, τ²=0.030) con la tabla de datos del forest plot. La sesión es un fixture construido a partir de la salida real de la herramienta y cargado por el host, no un mockup.</sub>

# dsh-meta-analysis

Versión actual `0.1.18`。

**Agrupa los tamaños de efecto — con una aritmética que puedes comprobar línea por línea.**

*Conversión de tamaños de efecto con fórmulas con nombre, agrupación de efectos fijos y aleatorios de DerSimonian–Laird, Q / I² / τ², datos de forest plot, Markdown + SARIF y una prueba de Egger ligera que se niega a ejecutarse con menos de diez estudios.*

[English](README.md) · [简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)]()

</div>

---

## Qué hace

- **`ma_pool`** — agrupación por varianza inversa en una sola escala de análisis. Fijo: `w = 1/v`, agrupado `Σwθ/Σw`, `SE = 1/√Σw`. Aleatorio: `τ²` de DerSimonian–Laird, pesos `1/(v+τ²)`. Informa Q, df, p, I², τ², los pesos por estudio y la CI/p agrupadas en el nivel de confianza solicitado (`level`, por defecto 0.95).
- **`ma_convert`** — OR⇄logOR, RR⇄logRR (SE a partir de una CI), d⇄r, d⇄OR (aproximación logística), SMD a partir de dos medias, SE a partir de una CI. Cada resultado nombra la fórmula y cualquier aproximación.
- **`ma_report`** — datos de forest plot independientes del renderizador (efecto, CI, % de peso + fila agrupada), Markdown, SARIF 2.1.0.
- **Egger** — solo con k ≥ 10: MCO de θᵢ/SEᵢ sobre 1/SEᵢ; la intersección contrasta los efectos de estudios pequeños. Se etiqueta como ayuda de cribado, no como prueba de sesgo de publicación.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-meta-analysis/main/docs/assets/dsh-meta-analysis-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-meta-analysis/main/docs/assets/dsh-meta-analysis-flow-v5-light.svg" width="100%" alt="dsh-meta-analysis estructura: los estudios de una misma escala de análisis pasan por la agrupación de efectos fijos y de efectos aleatorios de DerSimonian–Laird, producen Q / df / pQ / I² / τ² y las filas del forest plot, y se renderizan como markdown, SARIF 2.1.0 y datos de forest plot; Egger solo se ejecuta con k ≥ 10 y es una ayuda de cribado, no una prueba de sesgo de publicación">
</picture>

*Estructura: entrada → agrupación → informe; `result`, `markdown` y `sarif` son las salidas, y un `level` distinto de 0.95 se respeta en todo. Las etiquetas de token dentro del diagrama son los nombres reales de las herramientas y de los campos, así que la misma imagen sirve para los cinco idiomas.*

## Qué no hace

- **Ningún ajuste de modelo más allá de DL.** Sin REML/Paule–Mandel, sin meta-regresión, sin automatización de subgrupos ni de leave-one-out (las entradas las varías tú), sin trim-and-fill.
- **Sin juicio de riesgo de sesgo.** Los pesos no codifican la calidad del estudio.
- **Sin extracción de datos.** Los tamaños de efecto y sus SE deben aportarse en una sola escala; `ma_convert` ayuda a producirlos.
- **Sin gráficos.** Se ofrecen los datos del forest plot; el dibujo pertenece al host u otra herramienta.
- **Sin almacén de evidencia.** Este plugin es aritmética pura: no escribe nada en disco y el README lo dice en lugar de fingir que existe un registro REP.

## Fórmulas

| Cantidad | Fórmula |
|---|---|
| Efecto fijo agrupado | `Σwᵢθᵢ / Σwᵢ`, `wᵢ = 1/vᵢ` |
| Efecto aleatorio agrupado | igual con `wᵢ* = 1/(vᵢ + τ²)` |
| Q | `Σ wᵢ(θᵢ − θ_FE)²`, df = k−1 |
| I² | `max(0, (Q − df)/Q)` |
| τ² (DL) | `max(0, (Q − df)/(Σw − Σw²/Σw))` |
| SE a partir de CI | `(high − low)/(2·z)` |
| d→r | `d/√(d²+4)` |
| d⇄OR | `exp(d·π/√3)` / `log(OR)·√3/π` |
| SMD | `(m₁−m₂)/s_pooled`, SE `√(1/n₁+1/n₂+d²/(2(n₁+n₂)))` |
| Egger | intersección MCO de `θᵢ/SEᵢ` sobre `1/SEᵢ`, t con df = k−2 |

La p de cola normal usa una aproximación A&S 7.1.26 (~1e-7); Φ⁻¹ usa AS 241 / PPND16 de Wichura (~1e-16); χ² y t usan fracciones continuas de gamma/beta incompletas regularizadas (~1e-10). Todo está implementado en `src/math.ts` sin dependencias.

## Herramientas

### `ma_pool`

`{ studies: [{label, effect, se?, ciLow?, ciHigh?}], model?, level? }` → `{ ok, result }`.

### `ma_convert`

`{ conversion, value?, low?, high?, level?, mean1?, sd1?, n1?, mean2?, sd2?, n2? }` → `{ ok, result }`.

### `ma_report`

`{ result, measure? }` → `{ ok, forest, markdown, sarif }`.

### Códigos de error

`INVALID_INPUT` (valores no finitos, SE/OR/RR no positivos, |r| ≥ 1, desacuerdo SE/CI, k < 2).

## Compatibilidad e instalación

| | |
|---|---|
| DeepSeek Harness | **`dsh-v0.3.0-rc.4`** (verificado 2026-12-18); peer `>=0.1.2-rc.1 <0.2.0 \|\| >=0.1.5-alpha.1 <0.2.0 \|\| >=0.1.6-0 <0.2.0 \|\| >=0.1.7-0 <0.2.0 \|\| >=0.2.0-0 <0.4.0-0 \|\| >=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0 \|\| >=0.3.0-0 <0.4.0-0` |
| Node | `^22.19.0 \|\| >=24.9.0` (probado en `24.22.1`), solo ESM |
| Peers | `@perrylink/dsh-research-core ^0.1.0`, `@deepseek-ai/cordis ^4.0.5-alpha.1 \|\| ~4.2.0-alpha.3`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 \|\| ~3.20.0-alpha.3` |
| Dependencias en tiempo de ejecución | **cero** |

```sh
dsh plugin --profile <name> add @perrylink/dsh-research-core dsh-meta-analysis
dsh --profile <name> --dump-config | grep dsh-meta-analysis
```

> **Nota sobre el peer común a la familia:** `@perrylink/dsh-research-core` se declara como peer por un contrato de instalación único y uniforme en toda la familia de investigación, aunque este paquete no lo importe en tiempo de ejecución.

## Configuración

| Clave | Por defecto | Significado |
|---|---|---|
| `enabled` | `true` | `false` no monta nada |
| `model` | `both` | modelo de agrupación por defecto (`fixed` / `random` / `both`) |
| `level` | `0.95` | nivel de confianza por defecto |

## Evaluación

El hero del README es ahora una **captura real de la tarjeta de resultado de la herramienta**, `docs/assets/dsh-meta-analysis-tool-card-2026-12-13.png`: la salida real de la herramienta se convirtió con `make-session.mjs` en una sesión fixture v4 validada por el host, la renderizó la interfaz web de DSH dsh-v0.3.0-rc.1 en un `DSH_HOME` aislado y se capturó con Playwright (2026-12-13; este repositorio no incluye `samples/quickstart`, así que cada captura registra el origen de su entrada en `input_constructed`/`input_note` dentro de `capture.json` y en el `spec-<repo>.json` del lote; tubería de captura: [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md)). Los banners hero antiguos generados, el diagrama de flujo y las imágenes de demostración permanecen en `docs/assets/` para enlaces externos y siguen siendo mockups ilustrativos.

![dsh-meta-analysis benchmark: una mockup ilustrativo (salida real renderizada) sobre el conjunto congelado de 20 casos sintéticos de meta-análisis — 20/20 casos pasan, con error absoluto máximo 1.110e-16 para el efecto agrupado, 8.527e-14 para Q y 2.220e-16 para I²](https://raw.githubusercontent.com/PerryLink/dsh-meta-analysis/main/docs/assets/dsh-meta-analysis-demo.gif)

*Animado: la stdout real del adaptador del benchmark sobre los fixtures congelados (sin red; reejecutado el 2026-11-21). Los valores esperados son la forma cerrada independiente del generador, no la salida del plugin.*

**23 pruebas unitarias**: funciones especiales frente a valores críticos conocidos (χ²(8,2)=0.9817, t(2.306,8)≈0.05, z(1.96)≈0.05, Φ⁻¹(0.975) con 12 decimales), conversiones (logOR+SE, d⇄r, d⇄OR, SMD, entradas imposibles), agrupación (estimaciones fijo/aleatorio calculadas a mano, Q=8, I²=0.75, τ²=0.03 con tres estudios), el nivel de confianza solicitado para las CI agrupadas y por estudio, SE derivada de la CI y rechazo de un desacuerdo SE/CI, modelos/niveles/estudios inválidos, el gating de Egger en k=10, advertencias de heterogeneidad, esquemas de herramientas, rechazo de informes malformados, informe de extremo a extremo, contrato del plugin, contrato del paquete y contrato de montaje habilitado/deshabilitado.

### Benchmark sintético de meta-análisis

**20 casos sintéticos deterministas** (conjunto de datos `meta` v0.1.0, congelado) en el repositorio hermano `dsh-research-bench`, bajo `data/meta`; no se incluye en este paquete. Cada caso aporta estudios (efecto + SE, o una CI simétrica) y valores esperados en forma cerrada para la agrupación fija/aleatoria, Q, df, pQ, I², τ² y la presencia de Egger.

Cobertura: 5 casos homogéneos (I²=0, τ²=0), 5 de heterogeneidad media y 4 alta (Q>df, τ²>0), 2 de efecto cero, 2 de efecto negativo y 2 de k pequeño; k = 2 (4 casos), 5 (5), 10 (6) y 12 (5); 10 diseños con SE iguales y 10 con SE distintas; entradas solo SE, solo CI y mixtas. Egger se ejecuta en los 11 casos con k ≥ 10 (incluido el límite k=10) y en ninguno de los 9 por debajo.

El adaptador llama a `pool(studies, { model: 'both' })` y compara con la implementación independiente del generador (sin importar el plugin ni derivar valores esperados de su salida). **20/20 casos pasan**; errores absolutos:

| Cantidad | Error absoluto máx. | Error absoluto medio | Tolerancia |
|---|---:|---:|---:|
| efecto fijo/aleatorio | 1.11e-16 | 8.33e-18 | 1e-6 |
| SE fija/aleatoria | 2.78e-17 | 1.74e-18 | 1e-6 |
| CI fija/aleatoria | 2.22e-16 | 3.96e-17 | 1e-6 |
| Q | 8.53e-14 | 7.58e-15 | 1e-6 |
| τ² | 8.33e-17 | 6.72e-18 | 1e-6 |
| I² | 2.22e-16 | 1.94e-17 | 1e-9 |
| pQ | 1.67e-15 | 1.96e-16 | 1e-9 |

El benchmark reveló un límite de precisión real: el antiguo Φ⁻¹ de Acklam se desviaba 1.6e-9 en el 95 %, y las SE derivadas de la CI amplificaban esa desviación hasta 1.12e-9 en la I² de dos casos. `normalQuantile` usa ahora AS 241; el error máximo de Q es 8.5e-14.

```sh
pnpm run build
pnpm run bench:meta        # lee ../dsh-research-bench/data/meta (BENCH_DIR lo sobrescribe)
```

Escribe `bench/results-meta.json` y `bench/results-meta.md` (sin marcas de tiempo; volver a ejecutarlo es idéntico byte a byte).

## Limitaciones conocidas (v0.1)

- Una sola escala de análisis por llamada; la armonización multi-escala corresponde a quien llama.
- Se sabe que el τ² de DL está sesgado con k pequeño; el plugin avisa cuando k < 5.
- La prueba de Egger asume una distribución normal de los efectos y tiene poca potencia por debajo de ~10 estudios.
- Sin intervalo de predicción (podría añadirse sin cambiar la interfaz).

## Licencia

Apache-2.0. Sin código de terceros en tiempo de ejecución.

## Familia y agradecimientos

<details>
<summary>Desplegar todos los plugins</summary>

| Plugin | Estado |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** |  |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** |  |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** |  |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** |  |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** |  |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** |  |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** |  |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** |  |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** |  |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** |  |
| **[dsh-github-bot](https://github.com/PerryLink/dsh-github-bot)** |  |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** |  |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** |  |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** |  |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** |  |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** |  |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** |  |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** |  |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** |  |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** |  |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** |  |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** |  |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** |  |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** |  |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** |  |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** |  |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** |  |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** |  |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** |  |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** |  |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** |  |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** |  |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** |  |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** |  |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** |  |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** |  |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** |  |
| **[dsh-param-repair](https://github.com/PerryLink/dsh-param-repair)** |  |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** |  |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** |  |
| **[dsh-phocinae](https://github.com/PerryLink/dsh-phocinae)** |  |
| **[dsh-phone-inbox](https://github.com/PerryLink/dsh-phone-inbox)** |  |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** |  |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** |  |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** |  |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** |  |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** |  |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** |  |
| **[dsh-primer](https://github.com/PerryLink/dsh-primer)** |  |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** |  |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** |  |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
