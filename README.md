# Verified Document Photo Requirements Dataset

Open reference data on passport, visa and national ID photo requirements: 24 source-reviewed records covering 20 countries or regions, as CSV and JSON under CC BY 4.0. Each record gives the print size, the background, the head size rule, the digital file constraints where they were normalized, the official source it was checked against and the date of that check.

It is a structured reference collection, not a photo corpus, a training dataset or a model artifact. It is maintained by Yanis Barillon as part of [Passport Visa Photo Studio](https://passportvisaphotostudio.com/), an online passport and visa photo maker. The same data drives the site's free [requirements checker](https://passportvisaphotostudio.com/en/tools/document-photo-requirements-checker) and its [passport photo size atlas](https://passportvisaphotostudio.com/en/passport-photo-size-atlas).

- Browse the records as a table: https://yayadev91.github.io/document-photo-requirements/
- Content version: 1.1.2, published 2026-12-12
- Latest source review represented: 2026-11-05
- Records: 24 (16 passport, 7 visa, 1 national ID)
- JSON schema version: 1.0.0
- License: Creative Commons Attribution 4.0 International (CC BY 4.0)

## Get the data

| What | Where |
| --- | --- |
| Latest JSON in this repository | [`document-photo-requirements.json`](document-photo-requirements.json) |
| Latest CSV in this repository | [`document-photo-requirements.csv`](document-photo-requirements.csv) |
| Live JSON (no key, cross-origin requests allowed) | https://passportvisaphotostudio.com/data/document-photo-requirements.json |
| Live CSV | https://passportvisaphotostudio.com/data/document-photo-requirements.csv |
| API documentation | https://passportvisaphotostudio.com/api-docs |
| OpenAPI description | https://passportvisaphotostudio.com/openapi.json |
| Mirrors | [Hugging Face](https://huggingface.co/datasets/passport-visa-photo-studio/document-photo-requirements), [Kaggle](https://www.kaggle.com/datasets/yanisbarillon1/verified-document-photo-requirements-dataset) |

```js
const res = await fetch('https://passportvisaphotostudio.com/data/document-photo-requirements.json')
const { records } = await res.json()
const us = records.find((r) => r.id === 'US:passport')
console.log(us.dimensions.widthMm, us.dimensions.heightMm) // 51 51
```

```python
import pandas as pd

url = 'https://raw.githubusercontent.com/yayadev91/document-photo-requirements/main/document-photo-requirements.csv'
df = pd.read_csv(url)
```

The live files may advance after a release. For reproducible work, use a versioned file from this repository and record its checksum.

## Use it as a package

The repository builds as a JavaScript package and as a Python package, both named `document-photo-requirements`. Each carries the same records and a small lookup helper, with no dependency.

```text
npm install github:yayadev91/document-photo-requirements
pip install git+https://github.com/yayadev91/document-photo-requirements
```

```js
import { getRequirement, version } from 'document-photo-requirements'

const uk = getRequirement('GB', 'passport')
console.log(version, uk.dimensions.widthMm, uk.dimensions.heightMm) // 1.1.2 35 45
```

```python
import document_photo_requirements as dpr

uk = dpr.get_requirement("GB", "passport")
print(dpr.VERSION, uk["dimensions"]["widthMm"], uk["dimensions"]["heightMm"])  # 1.1.2 35 45
```

## Records

<!-- records:start -->
| Country or region | Document | Print size | Background | Self-made photo accepted | Source reviewed | Guide | Official source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Algeria | Passport | 35 x 45 mm (1.38 x 1.77 in) | Plain, even white background with no border or shadow. | Yes | 2026-08-18 | [Algeria passport photo guide (in French)](https://passportvisaphotostudio.com/fr/photo-passeport/algerie) | [Ministère de l'Intérieur, des Collectivités Locales et des Transports d'Algérie](https://passeport.interieur.gov.dz/fr/Informations_Fr/Normes_Photographie) |
| Argentina | Visa | 40 x 40 mm (1.57 x 1.57 in) | Plain white background. | Yes | 2026-08-18 | [Argentina visa photo guide](https://passportvisaphotostudio.com/en/visa-photo/argentina) | [Ministerio de Relaciones Exteriores, Comercio Internacional y Culto de Argentina](https://www.cancilleria.gob.ar/es/servicios/visas/visa-para-turismo) |
| Australia | Passport | 35 x 45 mm (1.38 x 1.77 in) | Plain white or light background with contrast. | Not evaluated | 2026-04-30 | [Australia passport photo guide](https://passportvisaphotostudio.com/en/passport-photo/australia) | [Australian Passport Office](https://www.passports.gov.au/help/passport-photos) |
| Brazil | Passport | 50 x 70 mm (1.97 x 2.76 in) | Plain white background. | Not evaluated | 2026-05-03 | [Brazil passport photo guide](https://passportvisaphotostudio.com/en/passport-photo/brazil) | [Polícia Federal do Brasil](https://www.gov.br/pf/pt-br/assuntos/passaporte/documentacao/formulario/pagar-taxa/agendamento/atendimento-presencial/instrucoes-de-atendimento) |
| Brazil | Visa | 35 x 45 mm (1.38 x 1.77 in) | Plain white background. | Not evaluated | 2026-08-09 | [Brazil visa photo guide](https://passportvisaphotostudio.com/en/visa-photo/brazil) | [Brazil eVisa official portal / VFS Global](https://brazil.vfsevisa.com/assets/docs/Sample-Photo-Brazil-eVisa.pdf) |
| Canada | Passport | 50 x 70 mm (1.97 x 2.76 in) | Plain white or light-coloured background with face contrast. | No | 2026-11-05 | [Canada passport photo guide](https://passportvisaphotostudio.com/en/passport-photo/canada) | [Immigration, Refugees and Citizenship Canada](https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-passports/photos.html) |
| China | Visa | 33 x 48 mm (1.3 x 1.89 in) | Plain white or close-to-white background with no shadows or objects. | Not evaluated | 2026-08-06 | [China visa photo guide](https://passportvisaphotostudio.com/en/visa-photo/china) | [Chinese Visa Application Service Center / Consular Department of the Ministry of Foreign Affairs](https://pdf.visaforchina.cn/HKG3_EN/tongzhigonggao/405566224299331584.html) |
| Colombia | Visa | 30 x 40 mm (1.18 x 1.57 in) | Plain white background with no shadows or other people. | Not evaluated | 2026-08-18 | [Colombia visa photo guide](https://passportvisaphotostudio.com/en/visa-photo/colombia) | [Ministerio de Relaciones Exteriores de Colombia](https://www.cancilleria.gov.co/sites/default/files/FOTOS2025/Infografia%20fotografia%20para%20visas%20espa%C3%B1ol%20e%20ingles.pdf) |
| Egypt | Passport | 40 x 60 mm (1.57 x 2.36 in) | Plain white background. | Yes | 2026-08-18 | [Egypt passport photo guide](https://passportvisaphotostudio.com/en/passport-photo/egypt) | [Ministry of Foreign Affairs of Egypt](https://www.mfa.gov.eg/ar/ConsularServicesAndTransactions/Details/73) |
| France | National ID | 35 x 45 mm (1.38 x 1.77 in) | Plain light grey or light blue; white is not accepted. | No | 2026-11-05 | [France ID photo guide](https://passportvisaphotostudio.com/en/id-photo/france) | [ANTS — Agence Nationale des Titres Sécurisés](https://www.service-public.gouv.fr/particuliers/vosdroits/F10619) |
| France | Passport | 35 x 45 mm (1.38 x 1.77 in) | Plain light grey or light blue; white is not accepted. | No | 2026-11-05 | [France passport photo guide](https://passportvisaphotostudio.com/en/passport-photo/france) | [ANTS — Agence Nationale des Titres Sécurisés](https://www.service-public.gouv.fr/particuliers/vosdroits/F10619) |
| Germany | Passport | 35 x 45 mm (1.38 x 1.77 in) | Single-colour, shadow-free background with contrast to face and hair. | No | 2026-08-09 | [Germany passport photo guide](https://passportvisaphotostudio.com/en/passport-photo/germany) | [Federal Foreign Office / Federal Ministry of the Interior and Community](https://www.auswaertiges-amt.de/resource/blob/2557804/bae5d6c6a4bb3459c019132f10fad3d4/fotomustertafel-deutsch-drag-drop-data.pdf) |
| India | Passport | 35 x 45 mm (1.38 x 1.77 in) | Plain white background. | Not evaluated | 2026-04-30 | [India passport photo guide](https://passportvisaphotostudio.com/en/passport-photo/india) | [Passport Seva, Government of India](https://mportal.passportindia.gov.in/pdf/Guidelines_for_ICAO_Compliant_Photographs_for_Passport_Applications.pdf) |
| India | Visa | 51 x 51 mm (2.01 x 2.01 in) | Plain light-coloured or white background. | Not evaluated | 2026-04-30 | [India visa photo guide](https://passportvisaphotostudio.com/en/visa-photo/india) | [Bureau of Immigration, Government of India](https://indianvisaonline.gov.in/visa/instruction.html) |
| Indonesia | Passport | 51 x 51 mm (2.01 x 2.01 in) | Plain light background; Indonesian passport office capture uses a white background. | Not evaluated | 2026-05-03 | [Indonesia passport photo guide](https://passportvisaphotostudio.com/en/passport-photo/indonesia) | [Direktorat Jenderal Imigrasi Republik Indonesia / ICAO photo guidance](https://jogja.imigrasi.go.id/wp-content/uploads/2022/11/Aturan-ICAO-tentang-Foto-Paspor.pdf) |
| Japan | Passport | 35 x 45 mm (1.38 x 1.77 in) | Plain white or light background, with no shadows or patterns. | Not evaluated | 2026-08-06 | [Japan passport photo guide](https://passportvisaphotostudio.com/en/passport-photo/japan) | [Ministry of Foreign Affairs of Japan](https://www.mofa.go.jp/mofaj/toko/passport/ic_photo.html) |
| Malaysia | Passport | 35 x 50 mm (1.38 x 1.97 in) | White background without shadow. | Not evaluated | 2026-08-06 | [Malaysia passport photo guide](https://passportvisaphotostudio.com/en/passport-photo/malaysia) | [Immigration Department of Malaysia](https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/) |
| Morocco | Passport | 35 x 45 mm (1.38 x 1.77 in) | Plain light grey or light blue background, without a border, pattern, or shadow. | Not evaluated | 2026-08-18 | [Morocco passport photo guide (in French)](https://passportvisaphotostudio.com/fr/photo-passeport/maroc) | [Ministère de l'Intérieur du Maroc](https://www.passeport.ma/PDF/NORMES%20POUR%20LES%20PHOTOGRAPHIES.pdf) |
| Schengen area | Visa | 35 x 45 mm (1.38 x 1.77 in) | Plain light-coloured background, such as light grey or off-white. | Not evaluated | 2026-04-30 | [Schengen area visa photo guide](https://passportvisaphotostudio.com/en/visa-photo/schengen-area) | [European Commission / ICAO photo standards](https://home-affairs.ec.europa.eu/document/download/5bb16566-c8c2-4afb-b038-530f488cb72a_en?filename=icao_photograph_guidelines_en.pdf) |
| Singapore | Passport | 35 x 45 mm (1.38 x 1.77 in) | Plain white background; use light grey only when white hair needs contrast. | Not evaluated | 2026-04-30 | [Singapore passport photo guide](https://passportvisaphotostudio.com/en/passport-photo/singapore) | [Immigration & Checkpoints Authority Singapore](https://www.ica.gov.sg/photo-guidelines) |
| South Africa | Passport | 35 x 45 mm (1.38 x 1.77 in) | Plain light grey or cream background with no shadows or texture. | Yes | 2026-08-18 | [South Africa passport photo guide](https://passportvisaphotostudio.com/en/passport-photo/south-africa) | [Department of International Relations and Cooperation of South Africa](https://www.dirco.gov.za/uk/wp-content/uploads/sites/5/2024/04/Passport_Photo_Requirements.pdf) |
| United Kingdom | Passport | 35 x 45 mm (1.38 x 1.77 in) | Plain cream or light grey with clear contrast. | Not evaluated | 2026-04-30 | [United Kingdom passport photo guide](https://passportvisaphotostudio.com/en/passport-photo/united-kingdom) | [HM Passport Office](https://www.gov.uk/photos-for-passports/photo-requirements) |
| United States | Passport | 51 x 51 mm (2.01 x 2.01 in) | Plain white or off-white, with no shadows, texture, or lines. | Not evaluated | 2026-08-11 | [United States passport photo guide](https://passportvisaphotostudio.com/en/passport-photo/united-states) | [U.S. Department of State](https://travel.state.gov/en/passports/apply/help/photos.html) |
| United States | Visa | 51 x 51 mm (2.01 x 2.01 in) | Plain white or off-white, with no shadows. | Not evaluated | 2026-08-11 | [United States visa photo guide](https://passportvisaphotostudio.com/en/visa-photo/united-states) | [U.S. Department of State](https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/photos.html) |
<!-- records:end -->

"Self-made photo accepted" is the `selfServiceEligible` field: `true` only for documented eligibility, `false` for a documented restriction, and `null` (shown as "Not evaluated") when the submission channel was not evaluated. It never means that an authority will accept a given photo. Inch values are conversions from millimetres rounded to two decimals. Requirements and submission channels change: check the linked official source before you submit a photo.

## Fields

| Field | Meaning |
| --- | --- |
| `id` | Jurisdiction code and document type, for example `US:passport`. Records are sorted by this stable ID. |
| `country.code`, `country.name` | The country or region. |
| `documentType` | `passport`, `visa` or `idPhoto`. |
| `dimensions` | `widthMm` and `heightMm` are the primary values. `widthInchesApprox` and `heightInchesApprox` are conversions, not separately sourced values. |
| `digitalConstraints` | `format`, `widthPx`, `heightPx`, `minWidthPx`, `minHeightPx`, `maxFileSizeBytes` and `notes`. A `null` value means the value was not normalized, not that the authority has no rule. |
| `background` | `requirement` is the readable rule. `hex` is an editor rendering value, not an authority-specified colour unless the linked source states it. `preparationMode` records editor behaviour. |
| `headRule` | A normalized `summary` and, where available, percentage or millimetre ranges. |
| `selfServiceEligible` | See the note under the table above. |
| `officialSourceName`, `officialSourceUrl` | The issuing authority or standards source the record was checked against. |
| `lastReviewed` | The date that source was last reviewed for this record. |
| `canonicalGuideUrl` | The source-backed guide for the record on passportvisaphotostudio.com. |

The CSV file is a flat version of the same records.

## Versions

| Content version | Published | Records | Files |
| --- | --- | --- | --- |
| 1.1.2 | 2026-12-12 | 24 | `document-photo-requirements-v1.1.2.json`, `document-photo-requirements-v1.1.2.csv` |
| 1.1.1 | 2026-11-05 | 24 | `document-photo-requirements-v1.1.1.json`, `document-photo-requirements-v1.1.1.csv` |
| 1.1.0 | 2026-10-12 | 24 | `document-photo-requirements-v1.1.0.json`, `document-photo-requirements-v1.1.0.csv` |
| 1.0.0 | 2026-08-14 | 18 | `document-photo-requirements-v1.0.0.json`, `document-photo-requirements-v1.0.0.csv` |

Released files are never replaced: a correction appears in a new content version, and [`CHANGELOG.md`](CHANGELOG.md) names the records it touched. The unversioned `document-photo-requirements.json` and `.csv` are copies of the latest version. [`SHA256SUMS.txt`](SHA256SUMS.txt) holds the SHA-256 digest of every data file.

## Free tools built on this data

- [Document photo requirements checker](https://passportvisaphotostudio.com/en/tools/document-photo-requirements-checker), with the official source for each country
- [Passport photo size atlas](https://passportvisaphotostudio.com/en/passport-photo-size-atlas), the sizes compared in one chart
- [DS-160 photo validator](https://passportvisaphotostudio.com/en/tools/ds-160-photo-validator) for the U.S. visa form
- [China COVA visa photo validator](https://passportvisaphotostudio.com/en/tools/china-cova-photo-validator)
- [India eVisa and Passport Seva photo validator](https://passportvisaphotostudio.com/en/tools/india-evisa-passport-seva-photo-validator)
- [UK online passport photo checker](https://passportvisaphotostudio.com/en/tools/uk-online-passport-photo-checker)
- [How to print passport photos on a 4x6 sheet in a store](https://passportvisaphotostudio.com/en/print-passport-photo-4x6-in-store)
- [All country guides](https://passportvisaphotostudio.com/en/countries)

## Method, limits and corrections

- [`METHODOLOGY.md`](METHODOLOGY.md): what is included, how sources are reviewed, how values are normalized and versioned.
- [`LIMITATIONS.md`](LIMITATIONS.md): what the data must not be used for. It is a point-in-time snapshot, it covers 20 countries or regions and not the world, and it is not government, immigration or legal advice.
- [`CORRECTIONS.md`](CORRECTIONS.md): how to report an error. Write to support@passportvisaphotostudio.com with the record ID and the current official source.

No issuing authority endorses this dataset.

## Rebuild the generated files

```text
node tools/build-site.mjs
node tools/build-package.mjs
npm test
```

Both scripts read `document-photo-requirements.json`. The first rewrites the table above and `docs/index.html`, which GitHub Pages serves. The second rewrites `index.js`, the entry of the JavaScript package. The Python package reads the JSON and CSV files directly when it is built.

## Citation

> Barillon, Yanis. (2026). *Verified Document Photo Requirements Dataset* (Version 1.1.2) [Data set]. Passport Visa Photo Studio. https://github.com/yayadev91/document-photo-requirements

## License

Creative Commons Attribution 4.0 International (CC BY 4.0). See [`LICENSE`](LICENSE). The official sources that the records link to remain subject to their owners' terms.
