"""Verified Document Photo Requirements Dataset.

Source-reviewed passport, visa and national ID photo requirements, with the
official source and the review date of each record. The data is the same as
https://passportvisaphotostudio.com/data/document-photo-requirements.json at
the content version given by ``VERSION``.

Inclusion does not guarantee that an authority accepts a photo: check the
linked official source before submitting one.
"""

from __future__ import annotations

import json
from importlib import resources
from typing import Any, Dict, List, Optional

__all__ = [
    "DATASET",
    "RECORDS",
    "VERSION",
    "csv_text",
    "get_requirement",
    "get_requirement_by_id",
    "list_by_country",
    "list_by_document_type",
]

_JSON_NAME = "document-photo-requirements.json"
_CSV_NAME = "document-photo-requirements.csv"

DATASET: Dict[str, Any] = json.loads(
    resources.files(__name__).joinpath(_JSON_NAME).read_text(encoding="utf-8")
)
"""The whole dataset: release metadata, methodology notes and records."""

RECORDS: List[Dict[str, Any]] = DATASET["records"]
"""Every record, sorted by id (for example ``"US:passport"``)."""

VERSION: str = DATASET["datasetVersion"]
"""Content version of the data in this package."""

__version__ = VERSION


def csv_text() -> str:
    """The same records as flat CSV text."""
    return resources.files(__name__).joinpath(_CSV_NAME).read_text(encoding="utf-8")


def get_requirement_by_id(record_id: str) -> Optional[Dict[str, Any]]:
    """One record by its id, for example ``"US:passport"``."""
    for record in RECORDS:
        if record["id"] == record_id:
            return record
    return None


def get_requirement(country_code: str, document_type: str) -> Optional[Dict[str, Any]]:
    """One record by ISO country code (or ``"EU"`` for the Schengen area) and document type."""
    wanted = country_code.strip().upper()
    for record in RECORDS:
        if record["country"]["code"] == wanted and record["documentType"] == document_type:
            return record
    return None


def list_by_country(country_code: str) -> List[Dict[str, Any]]:
    """Every record of one country or region."""
    wanted = country_code.strip().upper()
    return [record for record in RECORDS if record["country"]["code"] == wanted]


def list_by_document_type(document_type: str) -> List[Dict[str, Any]]:
    """Every record of one document type: ``"passport"``, ``"visa"`` or ``"idPhoto"``."""
    return [record for record in RECORDS if record["documentType"] == document_type]
