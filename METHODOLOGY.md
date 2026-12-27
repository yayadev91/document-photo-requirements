# Methodology

## Scope and inclusion

The dataset is a manually normalized snapshot of passport, visa, and national ID photo requirements used by Passport Visa Photo Studio. A record is included only when it has a stored official issuing-authority or standards-source URL, a recorded source-review date, photo dimensions, a background rule, and a head-size or face-position rule.

Content version 1.1.2 includes 24 records across 20 countries or regions. Inclusion means the record passed the project's source and field-completeness checks; it does not mean an issuing authority endorses the dataset or guarantees photo acceptance.

## Source review

Editors review public government, immigration, embassy, consular, or international standards guidance. Each record stores the source name, source URL, and date last reviewed. When a requirement is spread across more than one official page, the record uses the most directly relevant source and may preserve additional context in notes or its linked canonical guide.

The latest source review represented in this snapshot is 2026-11-05, when the Canada and France records were rechecked. All other records keep their earlier review dates. Release 1.1.2 rechecked no source.

## Normalization

- Millimetres are the primary physical-dimension unit.
- Approximate inch values are mathematical conversions rounded to two decimal places, not separately sourced authority values.
- Digital fields are populated only when normalized values exist in the canonical editor preset. Free-text notes may combine official details with editor-specific handling guidance.
- Background requirements preserve a readable rule. A hexadecimal value, when present, is an editor rendering value and must not be interpreted as an authority-specified color unless the linked source explicitly states it.
- `background.preparationMode` records editor behavior, not a submission or acceptance claim.
- Head rules retain the normalized summary and, where available, structured percentage or millimetre ranges.
- `selfServiceEligible` is `true` only for documented eligibility, `false` for a documented restriction, and `null` when the submission channel was not evaluated.

## Identifiers and ordering

Each record ID combines the jurisdiction code and document type, for example `US:passport`. Records are sorted by this stable ID. Document types are `passport`, `visa`, and `idPhoto`.

## Release metadata

- `schemaVersion` identifies JSON schema compatibility, currently 1.0.0.
- `datasetVersion` identifies the content release, currently 1.1.2.
- `releaseDate` is the publication date of the content release, 2026-12-12.
- `recordCount` must equal the number of records in the JSON array.
- `lastUpdated` remains the most recent `lastReviewed` date among included records, 2026-11-05.
- Canonical guide URLs point to the source-backed guide for the record.

The separate content version and release date are compatible additions. Existing schema 1.0.0 record fields and the CSV column list are unchanged. The initial v1.0.0 JSON predates these additions and is preserved as originally released.

## Quality controls and versioning

The exporter validates distinct schema and content versions, unique IDs, record count, latest-review metadata, release chronology, HTTPS source and guide URLs, and the canonical CSV header. SHA-256 checksums cover the exact bytes of the JSON and CSV files.

Content releases use semantic versioning: patch for corrected values or non-breaking clarifications, minor for added records or compatible fields, and major for incompatible schema or identifier changes. Schema compatibility advances separately when needed. Released files are immutable; changed content requires a new version. Historical snapshot checks use historical records and checksums rather than current live data.
