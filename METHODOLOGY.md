# Methodology

## Scope and inclusion

The dataset is a manually normalized snapshot of passport, visa, and national ID photo requirements used by Passport Visa Photo Studio. A record is included only when it has:

- a stored official issuing-authority or standards-source URL;
- a recorded source-review date;
- photo dimensions;
- a background rule; and
- a head-size or face-position rule.

Version 1.0.0 includes 18 records across 14 countries or regions. Inclusion means the record passed the project's source and field-completeness checks; it does not mean an issuing authority endorses the dataset or guarantees a submitted photo will be accepted.

## Source review

Editors review public government, immigration, embassy, consular, or international standards guidance. Each record stores the source name, source URL, and date last reviewed. When a requirement is spread across more than one official page, the record uses the most directly relevant source and may preserve additional context in its notes or linked canonical guide.

## Normalization

- Millimetres are the primary physical-dimension unit.
- Approximate inch values are mathematical conversions rounded to two decimal places, not separately sourced authority values.
- Digital fields are populated only when normalized values exist in the canonical editor preset. Free-text notes may combine official details with editor-specific handling guidance.
- Background requirements preserve a readable rule. A hexadecimal value, when present, is an editor rendering value and must not be interpreted as an authority-specified color unless the linked source explicitly states it.
- `background.preparationMode` records editor behavior, not a submission or acceptance claim.
- Head rules retain the normalized summary and, where available, structured percentage or millimetre ranges.
- `selfServiceEligible` is `true` only for documented eligibility, `false` for a documented restriction, and `null` when the submission channel was not evaluated.

## Identifiers and ordering

Each record ID combines the jurisdiction code and document type, for example `US:passport`. Records are sorted by this stable ID. Document types in v1.0.0 are `passport`, `visa`, and `idPhoto`.

## Release metadata

- `schemaVersion` identifies the dataset schema and release line.
- `recordCount` must equal the number of records in the JSON array.
- `lastUpdated` is the most recent `lastReviewed` date among included records.
- Canonical guide URLs point to the English source-backed guide for the record.

## Quality controls

The release exporter fails when it encounters duplicate IDs, an inconsistent record count, an incorrect `lastUpdated` value, a version mismatch, or a non-HTTPS official-source or guide URL. The CSV header is checked against the canonical column list. A deterministic SHA-256 manifest protects the JSON and CSV snapshots against accidental modification.

## Versioning

Releases use semantic versioning:

- Patch: corrected values, fixed links, or clarification that does not change the schema.
- Minor: new records or backward-compatible fields.
- Major: incompatible schema or identifier changes.

Released directories are immutable. Corrections are published in a new version under the policy in `CORRECTIONS.md`.
