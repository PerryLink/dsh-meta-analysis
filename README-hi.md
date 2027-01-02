# dsh-meta-analysis

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)](package.json)

<!-- automd:compat -->
Verified on DeepSeek Harness `dsh-v0.4.0-rc.1` · Node `>=24.9.0 <25 || >=26.13.1` · Peer `dsh-research-core ^0.1.0` · Zero runtime dependencies
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm कुल डाउनलोड: **4,789** (2026-11-08 से 2026-12-21, [आधिकारिक API](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-meta-analysis); npm आधिकारिक गणना, CI/मिरर/बॉट सहित)
<!-- /automd:npm-downloads -->

![dsh-meta-analysis real tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-meta-analysis-tool-card-2026-12-13.png)

## अवलोकन

`dsh-meta-analysis` DeepSeek Harness के लिए ऑडिट योग्य, स्थानीय मेटा-विश्लेषण गणित प्रदान करता है। यह स्पष्ट रूप से नामित सूत्रों के साथ प्रभाव आकारों को परिवर्तित करता है, फिक्स्ड-इफेक्ट और DerSimonian–Laird रैंडम-इफेक्ट्स मॉडल के तहत अध्ययनों को पूल करता है, विषमता (`Q`, `df`, `pQ`, `I²`, `τ²`) की रिपोर्ट करता है, Markdown और SARIF 2.1.0 रिपोर्ट के साथ रेंडरर-अज्ञेय फॉरेस्ट-प्लॉट डेटा आउटपुट करता है, और `k >= 10` होने पर हल्का Egger स्मॉल-स्टडी स्क्रीनिंग परीक्षण चलाता है।

## त्वरित शुरुआत

साझा रिसर्च कोर पीयर के साथ प्लगइन इंस्टॉल करें:

```sh
dsh plugin --profile <name> add dsh-research-core dsh-meta-analysis
dsh --profile <name> --dump-config | grep dsh-meta-analysis
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String dsh-meta-analysis
```

एजेंट से `ma_convert`, `ma_pool`, और `ma_report` का उपयोग करके प्रभाव आकार परिवर्तित करने या एक सामान्य स्केल पर अध्ययन पंक्तियों को पूल करने के लिए कहें।

## मुख्य क्षमताएँ

- **इनवर्स-वेरिएंस पूलिंग (`ma_pool`)**: फिक्स्ड-इफेक्ट (`w = 1/v`) और DerSimonian–Laird रैंडम-इफेक्ट्स (`w = 1/(v + τ²)`) अनुमान, विश्वास अंतराल, p-मान, प्रति-अध्ययन भार और विषमता आँकड़े (`Q`, `df`, `pQ`, `I²`, `τ²`) की गणना करता है।
- **पारदर्शी प्रभाव-आकार रूपांतरण (`ma_convert`)**: `OR ⇄ logOR`, `RR ⇄ logRR`, `d ⇄ r`, `d ⇄ OR` (लॉजिस्टिक सन्निकटन), दो माध्यों से मानकीकृत माध्य अंतर (SMD), और विश्वास अंतराल से मानक त्रुटि परिवर्तित करता है, तथा प्रत्येक परिणाम पर सूत्र और किसी भी सन्निकटन का नाम देता है।
- **संरचित रिपोर्टिंग (`ma_report`)**: रेंडरर-अज्ञेय फॉरेस्ट-प्लॉट पंक्तियाँ, Markdown सारांश, SARIF 2.1.0 निष्कर्ष और सख्ती से `k >= 10` होने पर Egger रिग्रेशन इंटरसेप्ट स्क्रीनिंग परीक्षण उत्सर्जित करता है।

## यह कैसे काम करता है

![dsh-meta-analysis workflow diagram](docs/assets/dsh-meta-analysis-flow-v5-light.svg)

एकल विश्लेषण स्केल पर संरेखित अध्ययन फिक्स्ड और रैंडम पूल्ड प्रभावों तथा विषमता मीट्रिक्स की गणना के लिए `ma_pool` से गुजरते हैं; फिर `ma_report` स्थानीय फ़ाइलों को बदले बिना या बाहरी सेवाओं को कॉल किए बिना पूल्ड ऑब्जेक्ट को फॉरेस्ट-प्लॉट डेटा, Markdown और SARIF 2.1.0 में फ़ॉर्मेट करता है।

## कमांड, टूल और UI

- `ma_pool` — कॉन्फ़िगर करने योग्य विश्वास स्तर (डिफ़ॉल्ट `0.95`) पर फिक्स्ड, रैंडम या दोनों मॉडल के तहत अध्ययन प्रभावों और मानक त्रुटियों को पूल करता है।
- `ma_convert` — सामान्य प्रभाव-आकार स्केल को परिवर्तित करता है और स्पष्ट सूत्र लेबल के साथ विश्वास अंतराल से SE निकालता है।
- `ma_report` — फॉरेस्ट-प्लॉट तालिकाएँ, Markdown रिपोर्ट, SARIF 2.1.0 पेलोड और `k >= 10` Egger स्क्रीनिंग नोट्स रेंडर करता है।

## कॉन्फ़िगरेशन

मुख्य विकल्प: `enabled` (`true`), `model` (`"both"` — `"fixed"`, `"random"`, या `"both"`), और `level` (`0.95`)। पूर्ण स्कीमा और टूल पैरामीटर तालिकाओं के लिए [docs/configuration.md](docs/configuration.md) देखें।

## सुरक्षा सीमाएँ, अनुमतियाँ और ज्ञात सीमाएँ

- **स्थानीय शुद्ध गणित**: शून्य रनटाइम निर्भरताएँ, शून्य नेटवर्क एक्सेस और शून्य डिस्क लेखन।
- **पद्धतिगत दायरा**: पूलिंग के लिए आवश्यक है कि सभी इनपुट अध्ययन एक ही विश्लेषण स्केल साझा करें; प्लगइन अध्ययन की गुणवत्ता, पक्षपात या अनुपस्थित डेटा के बजाय गणित को सत्यापित करता है।
- **Egger गेट**: `k < 10` के लिए स्मॉल-स्टडी रिग्रेशन छोड़ दिया जाता है और इसे सख्ती से स्क्रीनिंग सहायता के रूप में लेबल किया जाता है।

## संगतता

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (`dsh-v0.4.0-rc.1` पर सत्यापित)।
- **Node.js**: `>=24.9.0 <25 || >=26.13.1` (केवल ESM)।
- **Peers**: `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery`।

## एक्सटेंशन और उन्नत उपयोग

- व्यवस्थित-समीक्षा स्क्रीनिंग लॉग के लिए `dsh-sr-ledger` और सीलबंद साक्ष्य रिपोर्ट तैयार करने के लिए `dsh-research-report` के साथ जोड़ें।
- `dsh-research-bench` (`data/meta`) के विरुद्ध `pnpm run bench:meta` के माध्यम से फ़्रोज़न सिंथेटिक सटीकता सुइट चलाएँ।

## अक्सर पूछे जाने वाले प्रश्न

- **Egger परीक्षण क्यों नहीं चला?** डिज़ाइन के अनुसार, कम शक्ति वाले गलत अलार्म से बचने के लिए `ma_report` केवल `k >= 10` अध्ययन मौजूद होने पर ही Egger रिग्रेशन इंटरसेप्ट की गणना करता है।
- **क्या `dsh-meta-analysis` `.research-rep` में फ़ाइलें लिखता है?** नहीं। तीनों टूल इन-मेमोरी गणित करते हैं और संरचित JSON, Markdown और SARIF आउटपुट लौटाते हैं।

## इकोसिस्टम और अंतरसंचालनीयता

PerryLink DeepSeek Harness प्लगइन परिवार का हिस्सा। [docs/family.md](docs/family.md) में पूरा कैटलॉग ब्राउज़ करें।

## विकास और लाइसेंस

```sh
pnpm run check
```

[Apache-2.0](LICENSE) के तहत लाइसेंस प्राप्त। सुरक्षा नीति [SECURITY.md](SECURITY.md) में है।

<!-- automd:footer -->
© PerryLink contributors · Apache-2.0
<!-- /automd:footer -->
