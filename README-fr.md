# dsh-meta-analysis

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Plugin local de méta-analyse en arithmétique pure pour DSH (`ma_pool`, `ma_convert`, `ma_report`) : agrégation par variance inverse, conversions de tailles d'effet à formules nommées, diagnostics d'hétérogénéité, données de forest plot, rapports Markdown/SARIF 2.1.0 et dépistage léger d'Egger lorsque `k >= 10`.

![Carte outil dsh-meta-analysis](docs/assets/dsh-meta-analysis-tool-card-2026-12-13.png)

## Vue d'ensemble

`dsh-meta-analysis` fournit trois outils statistiques déterministes sans dépendance d'exécution pour la synthèse de preuves dans DSH :

- **`ma_pool`** : exécute l'agrégation par variance inverse à effets fixes (`w = 1/v`) et à effets aléatoires de DerSimonian–Laird (`w = 1/(v + τ²)`), retournant l'effet agrégé, l'intervalle de confiance, la valeur p bilatérale, les poids par étude et les indices d'hétérogénéité (`Q`, `df`, `pQ`, `I²`, `τ²`).
- **`ma_convert`** : convertit tailles d'effet et variances à l'aide de formules explicitement nommées (`OR ⇄ logOR`, `RR ⇄ logRR`, `d ⇄ r`, `d ⇄ OR` approximation logistique, SMD à partir de deux moyennes, et calcul rétroactif de l'erreur standard depuis un intervalle de confiance).
- **`ma_report`** : génère des lignes de forest plot indépendantes du moteur de rendu, des résumés Markdown, des résultats SARIF 2.1.0 et un dépistage léger par régression d'Egger strictement lorsque `k >= 10`.

Tous les calculs s'exécutent localement en JavaScript pur, sans dépendance d'exécution, sans appel réseau et sans écriture sur disque.

## Démarrage rapide

Installez le plugin avec `dsh-research-core` dans votre profil DSH :

```bash
dsh plugin --profile <name> add dsh-research-core dsh-meta-analysis
```

Flux minimal :

1. Utilisez `ma_convert` pour normaliser des métriques hétérogènes (OR avec IC à 95 %, moyennes/écarts-types de deux groupes) sur une même échelle d'effet et d'erreur standard.
2. Transmettez la liste standardisée à `ma_pool` pour calculer les effets fixes, les effets aléatoires de DerSimonian–Laird et `Q`, `I²`, `τ²`.
3. Appelez `ma_report` pour produire les lignes de forest plot, le tableau Markdown, la sortie SARIF 2.1.0 et (si `k >= 10`) le dépistage léger d'Egger.

## Capacités principales

- **Agrégation à effets fixes et aléatoires** : effets fixes par variance inverse (`w = 1/v`) et effets aléatoires DerSimonian–Laird (`w = 1/(v + τ²)`) avec niveau de confiance configurable.
- **Diagnostics d'hétérogénéité** : calcule le `Q` de Cochran, les degrés de liberté `df`, `pQ`, le `I²` de Higgins et la variance inter-études `τ²`.
- **Conversions de tailles d'effet nommées** : conversions traçables pour `OR ⇄ logOR`, `RR ⇄ logRR`, `d ⇄ r`, `d ⇄ OR` (approximation logistique), SMD depuis deux moyennes et SE depuis les intervalles de confiance.
- **Rapports structurés** : lignes de forest plot agnostiques au moteur graphique, rapports Markdown et diagnostics SARIF 2.1.0.
- **Dépistage protégé des petites études** : exécute le test léger d'Egger uniquement si `k >= 10` afin d'éviter les faux positifs sous-puissants.

## Fonctionnement

![Flux de travail dsh-meta-analysis](docs/assets/dsh-meta-analysis-flow-v5-light.svg)

1. **Normalisation** : `ma_convert` transforme les statistiques rapportées en effets et variances homogènes en consignant la formule utilisée.
2. **Agrégation et diagnostic** : `ma_pool` évalue poids, effets combinés, IC, statistiques z/p et indices d'hétérogénéité (`Q`, `df`, `pQ`, `I²`, `τ²`).
3. **Formatage et dépistage** : `ma_report` assemble les lignes de forest plot, tableaux Markdown, enregistrements SARIF 2.1.0 et le résultat d'Egger (`k >= 10`).

## Commandes, outils et interface

| Outil | Rôle | Sorties principales |
| --- | --- | --- |
| `ma_pool` | Agrégation effets fixes et aléatoires DerSimonian–Laird | Effet agrégé, IC, valeur p, poids, `Q`/`df`/`pQ`/`I²`/`τ²` |
| `ma_convert` | Conversions nommées de tailles d'effet et SE | Effet converti, variance/SE, identifiant de formule |
| `ma_report` | Forest plot, Markdown/SARIF 2.1.0 et Egger (`k >= 10`) | Lignes forest plot, rapport Markdown, SARIF 2.1.0, Egger |

## Configuration

Configurez le plugin dans votre profil DSH (schéma complet dans [docs/configuration.md](docs/configuration.md)) :

| Clé | Type | Défaut | Description |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` | Active ou désactive le plugin `dsh-meta-analysis`. |
| `model` | `"fixed" \| "random" \| "both"` | `"both"` | Modèle d'agrégation par défaut pour `ma_pool` et `ma_report`. |
| `level` | `number` | `0.95` | Niveau de confiance par défaut (ex. `0.95` pour un IC à 95 %). |

## Limites de sécurité, permissions et limitations connues

- **Zéro réseau et zéro écriture disque** : arithmétique pure locale ; aucun appel réseau sortant et aucune écriture dans `.research-rep` ou le workspace.
- **Zéro dépendance d'exécution** : aucun paquet tiers à l'exécution, réduisant la surface supply-chain.
- **Périmètre statistique** : couvre les effets fixes par variance inverse, les effets aléatoires DerSimonian–Laird et le dépistage léger d'Egger (`k >= 10`). Ne remplace pas R/Stata pour REML/Paule-Mandel, Hartung–Knapp ou les méta-analyses multivariées/en réseau.

## Compatibilité

- Conçu pour DSH avec `dsh-research-core` et le runtime Cordis (`cordis.patch.yml`).
- Environnement Node.js ESM ; vérifié par `pnpm run check` (typecheck, Vitest, synchronisation README, build, vérification du paquet) et `pnpm run bench:meta` sur `dsh-research-bench` (`data/meta`).

## Extensions et usage avancé

- Chaînez directement `ma_convert`, `ma_pool` et `ma_report` dans vos agents de revue systématique.
- Intégrez la sortie SARIF 2.1.0 de `ma_report` dans les audits automatisés de manuscrits pour signaler forte hétérogénéité ou asymétrie.
- Exécutez `pnpm run bench:meta` contre `dsh-research-bench` (`data/meta`) pour les benchmarks de précision.

## FAQ

**Pourquoi le dépistage d'Egger ne s'exécute-t-il que pour `k >= 10` ?**  
En dessous de 10 études, la régression d'Egger manque de puissance et produit trop de faux positifs ; le seuil `k >= 10` suit les recommandations méthodologiques usuelles.

**`dsh-meta-analysis` écrit-il dans `.research-rep` ?**  
Non. Les trois outils sont purement arithmétiques et sans état : aucune écriture disque ni appel d'API externe.

**Quel estimateur à effets aléatoires est utilisé ?**  
`ma_pool` utilise l'estimateur des moments de DerSimonian–Laird (`w = 1/(v + τ²)`).

## Écosystème et interopérabilité

Membre de la famille DSH Research (voir [docs/family.md](docs/family.md)) : s'associe naturellement à `dsh-research-core`, `dsh-sr-ledger`, `dsh-statcheck` et `dsh-manuscript-check`.

## Développement et licence

- Vérification standard : `pnpm run check`
- Suite de benchmarks : `pnpm run bench:meta`
- Journal des modifications et sécurité : [CHANGELOG.md](CHANGELOG.md), [SECURITY.md](SECURITY.md)
- Licence : voir [LICENSE](LICENSE) et [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)
