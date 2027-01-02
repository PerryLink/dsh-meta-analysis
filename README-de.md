# dsh-meta-analysis

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Lokales, rein arithmetisches Meta-Analyse-Plugin für DSH (`ma_pool`, `ma_convert`, `ma_report`) mit Invers-Varianz-Pooling, explizit benannten Effektgrößen-Konversionen, Heterogenitätsmaßen, Forest-Plot-Daten, Markdown-/SARIF-2.1.0-Berichten und leichtem Egger-Screening ab `k >= 10`.

![dsh-meta-analysis Tool-Karte](docs/assets/dsh-meta-analysis-tool-card-2026-12-13.png)

## Überblick

`dsh-meta-analysis` stellt drei deterministische Statistik-Tools ohne Laufzeitabhängigkeiten für Evidenzsynthese-Workflows in DSH bereit:

- **`ma_pool`**: Führt Fixed-Effect- (`w = 1/v`) und DerSimonian–Laird-Random-Effects-Pooling (`w = 1/(v + τ²)`) durch und liefert gepoolte Effekte, Konfidenzintervalle, zweiseitige p-Werte, Studiengewichte sowie Heterogenitätskennzahlen (`Q`, `df`, `pQ`, `I²`, `τ²`).
- **`ma_convert`**: Konvertiert Effektgrößen und Varianzen mit explizit benannten Formeln (`OR ⇄ logOR`, `RR ⇄ logRR`, `d ⇄ r`, `d ⇄ OR` logistische Näherung, SMD aus zwei Gruppenmittelwerten sowie SE-Rückrechnung aus Konfidenzintervallen).
- **`ma_report`**: Erzeugt renderer-agnostische Forest-Plot-Zeilen, lesbare Markdown-Zusammenfassungen, SARIF-2.1.0-Diagnosen und leichtes Egger-Regressions-Screening strikt bei `k >= 10`.

Alle Berechnungen laufen lokal in reinem JavaScript ohne Laufzeitabhängigkeiten, ohne Netzwerkzugriff und ohne Schreibvorgänge auf die Festplatte.

## Schnellstart

Gemeinsam mit `dsh-research-core` im DSH-Profil installieren:

```bash
dsh plugin --profile <name> add dsh-research-core dsh-meta-analysis
```

Minimaler Ablauf:

1. Mit `ma_convert` heterogene Studienkennzahlen (z. B. OR mit 95%-KI oder Mittelwerte/SD zweier Gruppen) auf eine gemeinsame Effektgrößen- und SE-Skala bringen.
2. Die standardisierte Studienliste an `ma_pool` übergeben, um Fixed-Effect-, DerSimonian–Laird-Random-Effects-Schätzungen sowie `Q`, `I²` und `τ²` zu berechnen.
3. Mit `ma_report` Forest-Plot-Daten, Markdown-Tabelle, SARIF-2.1.0-Ausgabe und (bei `k >= 10`) leichtes Egger-Screening erzeugen.

## Kernfunktionen

- **Fixed- & Random-Effects-Pooling**: Invers-Varianz-Fixed-Effect (`w = 1/v`) und DerSimonian–Laird-Random-Effects (`w = 1/(v + τ²)`) mit konfigurierbarem Konfidenzniveau.
- **Heterogenitätsdiagnostik**: Berechnet Cochrans `Q`, Freiheitsgrade `df`, `pQ`, Higgins' `I²` und Zwischen-Studien-Varianz `τ²`.
- **Benannte Effektgrößen-Konversionen**: Nachvollziehbare Umrechnungen für `OR ⇄ logOR`, `RR ⇄ logRR`, `d ⇄ r`, `d ⇄ OR` (logistische Näherung), SMD aus zwei Mittelwerten und SE aus Konfidenzintervallen.
- **Strukturierte Berichte**: Renderer-agnostische Forest-Plot-Zeilen, Markdown-Berichte und SARIF-2.1.0-Befunde für automatisierte Prüfpipelines.
- **Abgesichertes Small-Study-Screening**: Gibt leichtes Egger-Screening nur bei `k >= 10` aus, um unterpowerte Fehlalarme zu vermeiden.

## Funktionsweise

![dsh-meta-analysis Ablauf](docs/assets/dsh-meta-analysis-flow-v5-light.svg)

1. **Eingaben normalisieren**: `ma_convert` überführt Studienstatistiken in einheitliche Effektgrößen und Stichprobenvarianzen inklusive Formelkennung.
2. **Poolen & diagnostizieren**: `ma_pool` berechnet Gewichte, gepoolte Effekte, KI, z/p-Werte und Heterogenitätsmaße (`Q`, `df`, `pQ`, `I²`, `τ²`).
3. **Berichten & screenen**: `ma_report` erstellt Forest-Plot-Zeilen, Markdown-Tabellen, SARIF-2.1.0-Einträge und das bedingte Egger-Ergebnis (`k >= 10`).

## Befehle, Tools & UI

| Tool | Zweck | Zentrale Ausgaben |
| --- | --- | --- |
| `ma_pool` | Fixed-Effect- & DerSimonian–Laird-Random-Effects-Pooling | Gepoolter Effekt, KI, p-Wert, Gewichte, `Q`/`df`/`pQ`/`I²`/`τ²` |
| `ma_convert` | Benannte Effektgrößen- und SE-Konversionen | Konvertierter Effekt, Varianz/SE, Formelkennung |
| `ma_report` | Forest-Plot-Daten, Markdown/SARIF 2.1.0 & Egger (`k >= 10`) | Forest-Plot-Zeilen, Markdown-Bericht, SARIF 2.1.0, Egger |

## Konfiguration

Konfiguration im DSH-Profil (vollständiges Schema in [docs/configuration.md](docs/configuration.md)):

| Schlüssel | Typ | Standard | Beschreibung |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` | Aktiviert oder deaktiviert das Plugin `dsh-meta-analysis`. |
| `model` | `"fixed" \| "random" \| "both"` | `"both"` | Standard-Pooling-Modell für `ma_pool` und `ma_report`. |
| `level` | `number` | `0.95` | Standard-Konfidenzniveau (z. B. `0.95` für 95%-KI). |

## Sicherheitsgrenzen, Berechtigungen & bekannte Einschränkungen

- **Kein Netzwerk & keine Schreibvorgänge**: Reine lokale Arithmetik ohne ausgehende Netzwerkverbindungen und ohne Schreibzugriffe auf `.research-rep` oder Dateien im Workspace.
- **Keine Laufzeitabhängigkeiten**: Keine externen Laufzeitpakete, minimale Supply-Chain-Angriffsfläche.
- **Statistischer Umfang**: Umfasst Invers-Varianz-Fixed-Effect, DerSimonian–Laird-Random-Effects und leichtes Egger-Screening (`k >= 10`). Ersetzt keine spezialisierten R-/Stata-Pakete für REML/Paule-Mandel, Hartung–Knapp oder multivariate/Netzwerk-Meta-Analysen.

## Kompatibilität

- Entwickelt für DSH mit `dsh-research-core` und Cordis-Plugin-Laufzeit (`cordis.patch.yml`).
- Node.js-ESM-Umgebung; geprüft via `pnpm run check` (Typecheck, Vitest, README-Sync, Build, Paketprüfung) und `pnpm run bench:meta` gegen `dsh-research-bench` (`data/meta`).

## Erweiterungen & fortgeschrittene Nutzung

- Verbinden Sie `ma_convert`-Ausgaben direkt mit `ma_pool` und `ma_report` in mehrstufigen Systematic-Review-Agenten.
- Nutzen Sie SARIF-2.1.0-Ausgaben aus `ma_report`, um hohe Heterogenität oder Asymmetrie in automatisierten Manuskriptprüfungen zu markieren.
- Führen Sie lokale Genauigkeits-Benchmarks mit `pnpm run bench:meta` gegen `dsh-research-bench` (`data/meta`) aus.

## FAQ

**Warum läuft das Egger-Screening nur bei `k >= 10`?**  
Bei weniger als 10 Studien besitzen Small-Study-Regressionstests geringe Teststärke und erhöhte Falsch-Positiv-Raten; die Grenze `k >= 10` folgt gängigen Leitlinien.

**Schreibt `dsh-meta-analysis` Dateien nach `.research-rep`?**  
Nein. Alle drei Tools arbeiten zustandslos und rein arithmetisch ohne Dateizugriffe oder externe APIs.

**Welcher Random-Effects-Schätzer wird verwendet?**  
`ma_pool` nutzt den DerSimonian–Laird-Momentenschätzer (`w = 1/(v + τ²)`).

## Ökosystem & Interoperabilität

Teil der DSH-Research-Plugin-Familie (siehe [docs/family.md](docs/family.md)): harmoniert direkt mit `dsh-research-core`, `dsh-sr-ledger`, `dsh-statcheck` und `dsh-manuscript-check`.

## Entwicklung & Lizenz

- Standardprüfung: `pnpm run check`
- Benchmark-Suite: `pnpm run bench:meta`
- Änderungsprotokoll & Sicherheit: [CHANGELOG.md](CHANGELOG.md), [SECURITY.md](SECURITY.md)
- Lizenz: siehe [LICENSE](LICENSE) und [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)
