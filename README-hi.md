<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-meta-analysis/main/docs/assets/dsh-meta-analysis-tool-card-2026-12-13.png" width="100%" alt="dsh-meta-analysis का वास्तविक टूल-परिणाम कार्ड: DeepSeek Harness Web UI में ma_report कॉल खुला हुआ, उसके इनपुट आर्ग्युमेंट और टूल का वास्तविक आउटपुट">

<sub>वास्तविक स्क्रीनशॉट (2026-12-13, DSH <code>dsh-v0.3.0-rc.1</code>): <code>ma_report</code> टूल-परिणाम का Web UI रेंडर — इनपुट रिपॉज़िटरी के `test/meta.spec.ts` का तीन-अध्ययन संश्लेषित fixture है, और आउटपुट टूल द्वारा वास्तव में गणना किया गया pooling परिणाम (k=3, fixed/random effect 0.400, Q=8, I²=75.0%, τ²=0.030) तथा forest-plot डेटा तालिका है। सत्र वास्तविक टूल-आउटपुट से बनाए fixture से लोड हुआ, कोई mockup नहीं।</sub>

# dsh-meta-analysis

वर्तमान संस्करण `0.1.17`।

**प्रभाव आकारों को संयोजित करें — ऐसे अंकगणित से जिसे आप पंक्ति-दर-पंक्ति जाँच सकें।**

*नामित सूत्रों के साथ प्रभाव-आकार रूपांतरण, निश्चित-प्रभाव और DerSimonian–Laird यादृच्छिक-प्रभाव संयोजन, Q / I² / τ², forest plot डेटा, Markdown + SARIF, और एक हल्का Egger परीक्षण जो दस से कम अध्ययनों पर चलने से इनकार करता है।*

[English](README.md) · [简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)]()

</div>

---

## यह क्या करता है

- **`ma_pool`** — एक ही विश्लेषण-पैमाने पर व्युत्क्रम-विचरण संयोजन। निश्चित: `w = 1/v`, संयोजित `Σwθ/Σw`, `SE = 1/√Σw`। यादृच्छिक: DerSimonian–Laird `τ²`, भार `1/(v+τ²)`। Q, df, p, I², τ², प्रति-अध्ययन भार और अनुरोधित विश्वास स्तर (`level`, डिफ़ॉल्ट 0.95) पर संयोजित CI/p रिपोर्ट करता है।
- **`ma_convert`** — OR⇄logOR, RR⇄logRR (CI से SE), d⇄r, d⇄OR (लॉजिस्टिक सन्निकटन), दो माध्यों से SMD, CI से SE। हर परिणाम सूत्र और किसी भी सन्निकटन का नाम बताता है।
- **`ma_report`** — रेंडरर-निरपेक्ष forest plot डेटा (प्रभाव, CI, भार % + संयोजित पंक्ति), Markdown, SARIF 2.1.0।
- **Egger** — केवल k ≥ 10 पर: `θᵢ/SEᵢ` का `1/SEᵢ` पर OLS; अंतःखंड छोटे-अध्ययन प्रभावों की जाँच करता है। इसे स्क्रीनिंग सहायता कहा गया है, प्रकाशन-पूर्वाग्रह का प्रमाण नहीं।

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-meta-analysis/main/docs/assets/dsh-meta-analysis-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-meta-analysis/main/docs/assets/dsh-meta-analysis-flow-v5-light.svg" width="100%" alt="dsh-meta-analysis संरचना: एक ही विश्लेषण-पैमाने के अध्ययन निश्चित-प्रभाव और DerSimonian–Laird यादृच्छिक-प्रभाव संयोजन से गुज़रते हैं, Q / df / pQ / I² / τ² और forest plot पंक्तियाँ देते हैं, और markdown, SARIF 2.1.0 तथा forest plot डेटा के रूप में रेंडर होते हैं; Egger केवल k ≥ 10 पर चलता है और स्क्रीनिंग सहायता है, प्रकाशन-पूर्वाग्रह का प्रमाण नहीं">
</picture>

*संरचना: इनपुट → संयोजन → रिपोर्ट; `result`, `markdown` और `sarif` तीन आउटपुट हैं, और 0.95 से भिन्न `level` हर जगह लागू होता है। डायग्राम के अंदर टोकन लेबल असली टूल और फ़ील्ड नाम हैं, इसलिए एक ही चित्र पाँचों भाषाओं के लिए काम आता है।*

## यह क्या नहीं करता

- **DL से आगे कोई मॉडल फ़िटिंग नहीं।** कोई REML/Paule–Mandel नहीं, कोई मेटा-रिग्रेशन नहीं, उपसमूह या leave-one-out का कोई स्वचालन नहीं (इनपुट आपके हाथ में हैं), कोई trim-and-fill नहीं।
- **पूर्वाग्रह-जोखिम का कोई निर्णय नहीं।** भार अध्ययन की गुणवत्ता नहीं दर्शाते।
- **कोई डेटा निष्कर्षण नहीं।** प्रभाव आकार और SE एक ही पैमाने पर देने होंगे; `ma_convert` उन्हें बनाने में मदद करता है।
- **कोई प्लॉट नहीं।** forest plot डेटा दिया जाता है; चित्र बनाना होस्ट या किसी अन्य टूल का काम है।
- **कोई एविडेंस स्टोर नहीं।** यह प्लगइन शुद्ध अंकगणित है: डिस्क पर कुछ नहीं लिखा जाता, और README यही कहता है बजाय REP रिकॉर्ड होने का दिखावा करने के।

## सूत्र

| मात्रा | सूत्र |
|---|---|
| निश्चित संयोजित | `Σwᵢθᵢ / Σwᵢ`, `wᵢ = 1/vᵢ` |
| यादृच्छिक संयोजित | वही, `wᵢ* = 1/(vᵢ + τ²)` के साथ |
| Q | `Σ wᵢ(θᵢ − θ_FE)²`, df = k−1 |
| I² | `max(0, (Q − df)/Q)` |
| τ² (DL) | `max(0, (Q − df)/(Σw − Σw²/Σw))` |
| CI से SE | `(high − low)/(2·z)` |
| d→r | `d/√(d²+4)` |
| d⇄OR | `exp(d·π/√3)` / `log(OR)·√3/π` |
| SMD | `(m₁−m₂)/s_pooled`, SE `√(1/n₁+1/n₂+d²/(2(n₁+n₂)))` |
| Egger | `θᵢ/SEᵢ` का `1/SEᵢ` पर OLS अंतःखंड, t के साथ df = k−2 |

सामान्य-पुच्छ p, A&S 7.1.26 सन्निकटन (~1e-7) का उपयोग करता है; Φ⁻¹, Wichura के AS 241 / PPND16 (~1e-16) का; χ² और t नियमितीकृत अपूर्ण गामा/बीटा सतत भिन्नों (~1e-10) का। सब कुछ `src/math.ts` में बिना किसी निर्भरता के लागू है।

## टूल

### `ma_pool`

`{ studies: [{label, effect, se?, ciLow?, ciHigh?}], model?, level? }` → `{ ok, result }`.

### `ma_convert`

`{ conversion, value?, low?, high?, level?, mean1?, sd1?, n1?, mean2?, sd2?, n2? }` → `{ ok, result }`.

### `ma_report`

`{ result, measure? }` → `{ ok, forest, markdown, sarif }`.

### त्रुटि कोड

`INVALID_INPUT` (अंतिम-न-होने वाले मान, गैर-धनात्मक SE/OR/RR, |r| ≥ 1, SE/CI में असंगति, k < 2)।

## अनुकूलता और इंस्टॉल

| | |
|---|---|
| DeepSeek Harness | **`dsh-v0.3.0-rc.4`** (2026-12-18 को सत्यापित); peer `>=0.1.2-rc.1 <0.2.0 \|\| >=0.1.5-alpha.1 <0.2.0 \|\| >=0.1.6-0 <0.2.0 \|\| >=0.1.7-0 <0.2.0 \|\| >=0.2.0-0 <0.4.0-0 \|\| >=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0 \|\| >=0.3.0-0 <0.4.0-0` |
| Node | `^22.19.0 \|\| >=24.9.0` (`24.22.1` पर परीक्षित), केवल ESM |
| Peers | `@perrylink/dsh-research-core ^0.1.0`, `@deepseek-ai/cordis ^4.0.5-alpha.1 \|\| ~4.2.0-alpha.3`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 \|\| ~3.20.0-alpha.3` |
| रनटाइम निर्भरताएँ | **शून्य** |

```sh
dsh plugin --profile <name> add @perrylink/dsh-research-core dsh-meta-analysis
dsh --profile <name> --dump-config | grep dsh-meta-analysis
```

> **पूरे परिवार के साझा peer पर नोट:** `@perrylink/dsh-research-core` को पूरे रिसर्च परिवार में एक समान इंस्टॉल अनुबंध के लिए peer घोषित किया गया है, भले ही यह पैकेज रनटाइम पर उसे इंपोर्ट न करे।

## कॉन्फ़िगरेशन

| कुंजी | डिफ़ॉल्ट | अर्थ |
|---|---|---|
| `enabled` | `true` | `false` पर कुछ भी माउंट नहीं होता |
| `model` | `both` | डिफ़ॉल्ट संयोजन मॉडल (`fixed` / `random` / `both`) |
| `level` | `0.95` | डिफ़ॉल्ट विश्वास स्तर |

## मूल्यांकन

README का hero अब **वास्तविक टूल-परिणाम स्क्रीनशॉट** है, `docs/assets/dsh-meta-analysis-tool-card-2026-12-13.png`: टूल का वास्तविक आउटपुट `make-session.mjs` से होस्ट द्वारा सत्यापित v4 सत्र fixture बनाया गया, अलग `DSH_HOME` में DSH dsh-v0.3.0-rc.1 Web UI ने उसे रेंडर किया और Playwright से स्क्रीनशॉट लिया गया (2026-12-13; इस रिपॉज़िटरी में `samples/quickstart` नहीं है, इसलिए प्रत्येक कैप्चर अपने इनपुट का स्रोत `capture.json` और बैच के `spec-<repo>.json` में `input_constructed`/`input_note` के रूप में दर्ज करता है; कैप्चर पाइपलाइन: [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md))। पुराने प्रोग्रामेटिक hero, फ़्लो डायग्राम और डेमो चित्र बाहरी लिंक के लिए `docs/assets/` में बने रहते हैं और इलस्ट्रेटिव mockups ही हैं।

![dsh-meta-analysis बेंचमार्क: 20 फ़्रोज़न सिंथेटिक मेटा-विश्लेषण केसों पर एक इलस्ट्रेटिव मॉकअप — 20/20 केस पास, संयोजित प्रभाव के लिए अधिकतम निरपेक्ष त्रुटि 1.110e-16, Q के लिए 8.527e-14 और I² के लिए 2.220e-16](https://raw.githubusercontent.com/PerryLink/dsh-meta-analysis/main/docs/assets/dsh-meta-analysis-demo.gif)

*एनिमेटेड: फ़्रोज़न फ़िक्सचरों पर बेंचमार्क एडाप्टर का असली stdout (कोई नेटवर्क नहीं; 2026-11-21 को दोबारा चलाया गया)। अपेक्षित मान जनरेटर का स्वतंत्र बंद-रूप हैं, प्लगइन का आउटपुट नहीं।*

**23 यूनिट टेस्ट**: ज्ञात क्रिटिकल मानों के विरुद्ध विशेष फ़ंक्शन (χ²(8,2)=0.9817, t(2.306,8)≈0.05, z(1.96)≈0.05, Φ⁻¹(0.975) 12 दशमलव तक), रूपांतरण (logOR+SE, d⇄r, d⇄OR, SMD, असंभव इनपुट), संयोजन (हाथ से गणना किए गए निश्चित/यादृच्छिक अनुमान, तीन अध्ययनों से Q=8, I²=0.75, τ²=0.03), संयोजित और प्रति-अध्ययन CI के लिए अनुरोधित विश्वास स्तर, CI से व्युत्पन्न SE और SE/CI असंगति की अस्वीकृति, अमान्य मॉडल/स्तर/अध्ययन, k=10 पर Egger का गेटिंग, विषमता चेतावनियाँ, टूल स्कीमा, विकृत रिपोर्ट की अस्वीकृति, एंड-टू-एंड रिपोर्ट, प्लगइन अनुबंध, पैकेज अनुबंध और सक्षम/अक्षम माउंट अनुबंध।

### सिंथेटिक मेटा-विश्लेषण बेंचमार्क

**20 केसों का नियतात्मक सिंथेटिक बेंचमार्क** (डेटासेट `meta` v0.1.0, फ़्रोज़न) सहोदर रिपॉज़िटरी `dsh-research-bench` में `data/meta` के अंतर्गत है; इसे इस पैकेज में शामिल नहीं किया गया। हर केस अध्ययन (प्रभाव + SE, या एक सममित CI) और निश्चित/यादृच्छिक संयोजन, Q, df, pQ, I², τ² तथा Egger की उपस्थिति के लिए बंद-रूप अपेक्षित मान देता है।

कवरेज: 5 समरूप केस (I²=0, τ²=0), 5 मध्यम और 4 उच्च विषमता वाले (Q>df, τ²>0), 2 शून्य-प्रभाव, 2 ऋणात्मक-प्रभाव और 2 छोटे-k केस; k = 2 (4 केस), 5 (5), 10 (6) और 12 (5); 10 समान-SE और 10 असमान-SE डिज़ाइन; केवल-SE, केवल-CI और मिश्रित इनपुट। Egger उन 11 केसों पर चलता है जहाँ k ≥ 10 है (k=10 की सीमा सहित) और नीचे के 9 में से किसी पर नहीं।

एडाप्टर `pool(studies, { model: 'both' })` को कॉल करता है और जनरेटर के स्वतंत्र कार्यान्वयन से तुलना करता है (कोई प्लगइन इंपोर्ट नहीं, कोई अपेक्षित मान प्लगइन आउटपुट से नहीं लिया गया)। **20/20 केस पास**; निरपेक्ष त्रुटियाँ:

| मात्रा | अधिकतम निरपेक्ष त्रुटि | औसत निरपेक्ष त्रुटि | सहनशीलता |
|---|---:|---:|---:|
| निश्चित/यादृच्छिक प्रभाव | 1.11e-16 | 8.33e-18 | 1e-6 |
| निश्चित/यादृच्छिक SE | 2.78e-17 | 1.74e-18 | 1e-6 |
| निश्चित/यादृच्छिक CI | 2.22e-16 | 3.96e-17 | 1e-6 |
| Q | 8.53e-14 | 7.58e-15 | 1e-6 |
| τ² | 8.33e-17 | 6.72e-18 | 1e-6 |
| I² | 2.22e-16 | 1.94e-17 | 1e-9 |
| pQ | 1.67e-15 | 1.96e-16 | 1e-9 |

बेंचमार्क ने एक असली सटीकता-सीमा उजागर की: पुराना Acklam Φ⁻¹ 95% पर 1.6e-9 भटकता था, और CI से व्युत्पन्न SE ने उसे दो केसों की I² में 1.12e-9 के विचलन तक बढ़ा दिया। अब `normalQuantile` AS 241 का उपयोग करता है; Q की अधिकतम त्रुटि 8.5e-14 है।

```sh
pnpm run build
pnpm run bench:meta        # ../dsh-research-bench/data/meta पढ़ता है (BENCH_DIR ओवरराइड करता है)
```

यह `bench/results-meta.json` और `bench/results-meta.md` लिखता है (कोई टाइमस्टैम्प नहीं; दोबारा चलाने पर बाइट-दर-बाइट समान)।

## ज्ञात सीमाएँ (v0.1)

- प्रति कॉल एक ही विश्लेषण-पैमाना; बहु-पैमाना सामंजस्य कॉलर का काम है।
- DL का τ² छोटे k पर पक्षपाती माना जाता है; प्लगइन k < 5 पर चेतावनी देता है।
- Egger परीक्षण प्रभावों का सामान्य वितरण मानता है और ~10 अध्ययनों से नीचे कम शक्ति वाला है।
- कोई भविष्यवाणी अंतराल नहीं (इंटरफ़ेस बदले बिना जोड़ा जा सकता है)।

## लाइसेंस

Apache-2.0. रनटाइम पर कोई तृतीय-पक्ष कोड नहीं।

## परिवार और आभार

<details>
<summary>सभी प्लगइन खोलें</summary>

| प्लगइन | स्थिति |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 फ़्रोज़न — रेपो README देखें |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
