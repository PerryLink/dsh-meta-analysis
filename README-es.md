# dsh-meta-analysis

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)](package.json)

<!-- automd:compat -->
Verified on DeepSeek Harness `dsh-v0.4.0-rc.1` · Node `>=24.9.0 <25 || >=26.13.1` · Peer `dsh-research-core ^0.1.0` · Zero runtime dependencies
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Descargas acumuladas en npm: **4,789** (2026-11-08 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-meta-analysis); conteo bruto de npm incl. CI/espejos/bots)
<!-- /automd:npm-downloads -->

![dsh-meta-analysis real tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-meta-analysis-tool-card-2026-12-13.png)

## Descripción general

`dsh-meta-analysis` ofrece aritmética local y auditable de metanálisis para DeepSeek Harness. Convierte tamaños de efecto con fórmulas nombradas explícitamente, combina estudios bajo modelos de efectos fijos y efectos aleatorios de DerSimonian–Laird, informa la heterogeneidad (`Q`, `df`, `pQ`, `I²`, `τ²`), genera datos de gráfico de bosque agnósticos al renderizador junto con informes en Markdown y SARIF 2.1.0, y ejecuta una prueba ligera de cribado de Egger para estudios pequeños cuando `k >= 10`.

## Inicio rápido

Instala el complemento junto con el peer compartido del núcleo de investigación:

```sh
dsh plugin --profile <name> add dsh-research-core dsh-meta-analysis
dsh --profile <name> --dump-config | grep dsh-meta-analysis
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String dsh-meta-analysis
```

Pide al agente que convierta tamaños de efecto o combine filas de estudios en una escala común mediante `ma_convert`, `ma_pool` y `ma_report`.

## Capacidades principales

- **Combinación por varianza inversa (`ma_pool`)**: Calcula estimaciones de efectos fijos (`w = 1/v`) y efectos aleatorios de DerSimonian–Laird (`w = 1/(v + τ²)`), intervalos de confianza, valores p, pesos por estudio y estadísticas de heterogeneidad (`Q`, `df`, `pQ`, `I²`, `τ²`).
- **Conversión transparente de tamaños de efecto (`ma_convert`)**: Convierte `OR ⇄ logOR`, `RR ⇄ logRR`, `d ⇄ r`, `d ⇄ OR` (aproximación logística), diferencia de medias estandarizada (SMD) a partir de dos medias y error estándar a partir de intervalos de confianza, indicando la fórmula y cualquier aproximación en cada resultado.
- **Informes estructurados (`ma_report`)**: Emite filas de gráfico de bosque agnósticas al renderizador, resúmenes en Markdown, hallazgos SARIF 2.1.0 y una prueba de cribado del intercepto de regresión de Egger estrictamente cuando `k >= 10`.

## Cómo funciona

![dsh-meta-analysis workflow diagram](docs/assets/dsh-meta-analysis-flow-v5-light.svg)

Los estudios alineados en una única escala de análisis pasan por `ma_pool` para calcular los efectos combinados fijos y aleatorios y las métricas de heterogeneidad; a continuación, `ma_report` formatea el objeto combinado en datos de gráfico de bosque, Markdown y SARIF 2.1.0 sin modificar archivos locales ni llamar a servicios externos.

## Comandos, herramientas e interfaz

- `ma_pool` — Combina efectos de estudios y errores estándar bajo el modelo fijo, aleatorio o ambos con un nivel de confianza configurable (por defecto `0.95`).
- `ma_convert` — Convierte escalas comunes de tamaño de efecto y deriva el SE a partir de intervalos de confianza con etiquetas explícitas de fórmula.
- `ma_report` — Genera tablas de gráfico de bosque, informes Markdown, cargas SARIF 2.1.0 y notas de cribado de Egger para `k >= 10`.

## Configuración

Opciones clave: `enabled` (`true`), `model` (`"both"` — `"fixed"`, `"random"` o `"both"`) y `level` (`0.95`). Consulta [docs/configuration.md](docs/configuration.md) para ver el esquema completo y las tablas de parámetros de herramientas.

## Límites de seguridad, permisos y limitaciones conocidas

- **Aritmética pura local**: Cero dependencias de ejecución, cero acceso a red y cero escrituras en disco.
- **Alcance metodológico**: La combinación requiere que todos los estudios de entrada compartan una única escala de análisis; el complemento verifica la aritmética, no la calidad, el sesgo ni los datos faltantes de los estudios.
- **Umbral de Egger**: La regresión para estudios pequeños se omite para `k < 10` y se etiqueta estrictamente como ayuda de cribado.

## Compatibilidad

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (verificado en `dsh-v0.4.0-rc.1`).
- **Node.js**: `>=24.9.0 <25 || >=26.13.1` (solo ESM).
- **Peers**: `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery`.

## Extensiones y uso avanzado

- Combínalo con `dsh-sr-ledger` para registros de cribado de revisiones sistemáticas y con `dsh-research-report` para ensamblar informes de evidencia sellados.
- Ejecuta la suite sintética congelada de precisión mediante `pnpm run bench:meta` contra `dsh-research-bench` (`data/meta`).

## Preguntas frecuentes

- **¿Por qué no se ejecutó la prueba de Egger?** Por diseño, `ma_report` solo calcula el intercepto de regresión de Egger cuando hay `k >= 10` estudios para evitar falsas alarmas con baja potencia.
- **¿Escribe `dsh-meta-analysis` archivos en `.research-rep`?** No. Las tres herramientas realizan aritmética en memoria y devuelven salidas estructuradas en JSON, Markdown y SARIF.

## Ecosistema e interoperabilidad

Parte de la familia de complementos PerryLink para DeepSeek Harness. Explora el catálogo completo en [docs/family.md](docs/family.md).

## Desarrollo y licencia

```sh
pnpm run check
```

Licenciado bajo [Apache-2.0](LICENSE). Política de seguridad en [SECURITY.md](SECURITY.md).

<!-- automd:footer -->
© PerryLink contributors · Apache-2.0
<!-- /automd:footer -->
