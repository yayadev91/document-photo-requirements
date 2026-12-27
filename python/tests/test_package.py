import csv
import io
import re
import unittest

import document_photo_requirements as dpr


class PackageTest(unittest.TestCase):
    def test_counts_and_version(self):
        self.assertEqual(len(dpr.RECORDS), dpr.DATASET["recordCount"])
        self.assertEqual(dpr.VERSION, dpr.DATASET["datasetVersion"])
        self.assertEqual(dpr.__version__, dpr.VERSION)

    def test_lookups(self):
        us = dpr.get_requirement("us", "passport")
        self.assertIsNotNone(us)
        self.assertEqual(us["id"], "US:passport")
        self.assertIs(us, dpr.get_requirement_by_id("US:passport"))
        self.assertIsNone(dpr.get_requirement("XX", "passport"))
        self.assertEqual([r["id"] for r in dpr.list_by_country("fr")], ["FR:idPhoto", "FR:passport"])
        self.assertTrue(all(r["documentType"] == "visa" for r in dpr.list_by_document_type("visa")))

    def test_sources(self):
        for record in dpr.RECORDS:
            self.assertTrue(record["officialSourceUrl"].startswith("https://"), record["id"])
            self.assertTrue(re.fullmatch(r"\d{4}-\d{2}-\d{2}", record["lastReviewed"]), record["id"])

    def test_csv_matches_json(self):
        rows = list(csv.DictReader(io.StringIO(dpr.csv_text())))
        self.assertEqual(len(rows), len(dpr.RECORDS))
        self.assertEqual([row["id"] for row in rows], [r["id"] for r in dpr.RECORDS])


if __name__ == "__main__":
    unittest.main()
