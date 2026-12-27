# Changelog

## 1.1.2 - 2026-12-12

- Added the 420 x 560 pixel JPEG output to `digitalConstraints` for `CN:visa`. This is the largest size in the 354-420 x 472-560 pixel range of the China online visa application (COVA), and it is the standalone file the canonical editor preset now produces. The record's note now gives the usual 40-120 KB file size, says that this file is made for the COVA upload and keeps the head size and position of the 33 x 48 mm photo, and says that the print sheet keeps the 33 x 48 mm size. Its `lastReviewed` date is unchanged because the source was not reread for this release.
- No records were added or removed. The frozen v1.0.0, v1.1.0, and v1.1.1 files are unchanged.

## 1.1.1 - 2026-11-05

- Corrected `selfServiceEligible` from `null` to `false` for `CA:passport`, `FR:passport`, and `FR:idPhoto`. The official sources require a commercial photographer or photo studio in Canada, and a licensed professional or approved booth in France. Their digital and print notes now state this, and their `lastReviewed` date is 2026-11-05 because those sources were rechecked that day.
- Added the exact 630 x 810 pixel output to `digitalConstraints` for `IN:passport`, matching the Passport Seva guideline the record cites. Its `lastReviewed` date is unchanged because the source was not reread for this release.
- Added a note to `CN:visa` stating that the standalone 33 x 48 mm file does not meet the COVA upload rule of 354-420 x 472-560 pixels. Its `lastReviewed` date is unchanged.
- No records were added or removed. The frozen v1.0.0 and v1.1.0 files are unchanged.

## 1.1.0 - 2026-10-12

- Published the 24-record content snapshot already represented by the live source-reviewed collection, covering 20 countries or regions: 16 passport, 7 visa, and 1 national ID record.
- Added `AR:visa`, `CO:visa`, `DZ:passport`, `EG:passport`, `MA:passport`, and `ZA:passport` relative to the frozen v1.0.0 snapshot. These records retain their recorded source-review date of 2026-08-18.
- Separated `datasetVersion` (content release 1.1.0) from `schemaVersion` (compatible schema 1.0.0).
- Added `releaseDate` (2026-10-12), distinct from `lastUpdated` (latest represented source review, 2026-08-18).
- Corrected live dataset version and publication metadata. The publication is not a new verification of the underlying official requirements.
- Retained official requirement values, source URLs, and source-review dates from the canonical collection without modification.
- Preserved all frozen v1.0.0 files and their checksums. The export command now refuses to overwrite changed release artifacts and verifies historical releases independently of live data.

## 1.0.0 - 2026-08-14

- Published the first frozen, versioned release with 18 source-reviewed records: 12 passport, 5 visa, and 1 national ID requirement across 14 countries or regions.
- Included JSON and CSV distributions, methodology and limitation notes, a correction policy, CC BY 4.0 licensing, and SHA-256 checksums.
- Latest source review represented: 2026-08-11. The initial JSON only exposed `schemaVersion`; content version was also 1.0.0. Historical files remain unchanged.
