# Correction Policy

## Reporting an issue

Send corrections to support@passportvisaphotostudio.com with:

- the record ID and affected field;
- the current official source URL;
- the specific value believed to be incorrect;
- the proposed correction and supporting excerpt or page reference; and
- the date the official source was checked.

Do not send personal photos, passports, identity documents, application numbers, or payment information with a dataset correction.

## Review

The editorial team checks the cited authority, determines whether the issue affects normalized data, editor-only guidance, a source link, or explanatory text, and records a new review date when the underlying requirement has been rechecked. Conflicting official sources are not resolved by silently choosing the more convenient rule; the conflict is documented or the record is withheld until it can be resolved.

## Immutable releases

Published release files and their checksums are not silently replaced. A confirmed correction is made in the canonical dataset and published in a new semantic version:

- patch for a corrected value, source link, or non-breaking clarification;
- minor for added records or backward-compatible fields;
- major for incompatible schema or identifier changes.

The new release changelog identifies affected record IDs and the nature of the correction. Prior versions remain available for reproducibility. If an error creates an immediate risk of material misuse, the project may publish an erratum on the live dataset or archive landing page while preparing the corrected release, without altering the frozen v1.0.0 files.
