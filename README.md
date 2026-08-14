# Verified Document Photo Requirements Dataset

This directory is the frozen v1.0.0 release of the Passport Visa Photo Studio document-photo requirements dataset. It is a structured reference collection, not a photo corpus, training dataset, or model artifact. It contains 18 source-reviewed passport, visa, and national ID photo records covering 14 countries or regions.

## Release facts

- Version: 1.0.0
- Release date: 2026-08-14
- Latest source review represented: 2026-08-11
- Records: 18 (12 passport, 5 visa, 1 national ID)
- Geographic coverage: 14 countries or regions
- Language: English
- License: Creative Commons Attribution 4.0 International (CC BY 4.0)

## Files

| File | Purpose |
| --- | --- |
| `document-photo-requirements-v1.0.0.json` | Structured snapshot with release metadata, methodology notes, and records. |
| `document-photo-requirements-v1.0.0.csv` | Flat RFC 4180-compatible distribution for spreadsheets and analysis. |
| `SHA256SUMS.txt` | SHA-256 digests for the JSON and CSV data files. |
| `METHODOLOGY.md` | Inclusion, normalization, review, and versioning methodology. |
| `LIMITATIONS.md` | Scope, interpretation, and fitness-for-use limitations. |
| `CORRECTIONS.md` | Reporting and immutable-release correction policy. |
| `CHANGELOG.md` | Release history. |
| `LICENSE` | CC BY 4.0 license notice and attribution guidance. |

## Citation

Suggested citation before an archive DOI is assigned:

> Barillon, Yanis. (2026). *Verified Document Photo Requirements Dataset* (Version 1.0.0) [Data set]. Passport Visa Photo Studio. https://passportvisaphotostudio.com/data/document-photo-requirements.json

After archival publication, use the DOI landing page supplied by the archive instead of the live dataset URL. Do not modify these frozen files merely to insert the DOI.

## Verification and reproduction

From the repository root:

```text
npm run dataset:release -- --version 1.0.0 --check
```

To regenerate the three machine-generated artifacts from the canonical dataset module:

```text
npm run dataset:release -- --version 1.0.0
```

The export command reads `lib/requirementsDataset.ts`, validates record IDs, record count, latest-review metadata, and HTTPS source URLs, then writes deterministic UTF-8 JSON, CSV, and checksum files. `SHA256SUMS.txt` intentionally covers the two data distributions; documentation line endings may vary by checkout platform.

## Live resources

- JSON: https://passportvisaphotostudio.com/data/document-photo-requirements.json
- CSV: https://passportvisaphotostudio.com/data/document-photo-requirements.csv
- API documentation: https://passportvisaphotostudio.com/api-docs
- Country guides: https://passportvisaphotostudio.com/en/countries

The live resources may advance after this release. For reproducible research, use the frozen files in this directory or the corresponding archive deposit.
