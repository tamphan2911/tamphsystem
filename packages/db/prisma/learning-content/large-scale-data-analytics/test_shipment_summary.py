from pathlib import Path
from tempfile import TemporaryDirectory
import unittest

import pandas as pd

from shipment_summary import summarize_shipments


class ShipmentSummaryTest(unittest.TestCase):
    def test_real_teaching_fixture_counts_boundary_and_missing_separately(self):
        fixture = (
            Path(__file__).resolve().parents[5] /
            "apps/web/public/course-materials/practice/large-scale-data-analytics/shipments.csv"
        )
        result = summarize_shipments(fixture)
        for hub in ["NORTH", "SOUTH"]:
            self.assertEqual(result.loc[hub, "shipments"], 4)
            self.assertEqual(result.loc[hub, "observed"], 3)
            self.assertEqual(result.loc[hub, "on_time"], 2)
            self.assertEqual(result.loc[hub, "not_observed"], 1)
            self.assertAlmostEqual(result.loc[hub, "on_time_rate"], 2 / 3)

    def test_a_group_with_no_observations_has_no_rate(self):
        with TemporaryDirectory() as temp:
            path = Path(temp, "case.csv")
            path.write_text(
                "shipment_id,hub,service,promised_hours,elapsed_hours\n"
                "01,WEST,express,24,\n"
                "1,WEST,standard,48,\n",
                encoding="utf-8",
            )
            result = summarize_shipments(path)
            self.assertEqual(result.loc["WEST", "shipments"], 2)
            self.assertEqual(result.loc["WEST", "observed"], 0)
            self.assertTrue(pd.isna(result.loc["WEST", "on_time_rate"]))

    def test_duplicate_identifier_is_rejected(self):
        with TemporaryDirectory() as temp:
            path = Path(temp, "duplicate.csv")
            path.write_text(
                "shipment_id,hub,service,promised_hours,elapsed_hours\n"
                "01,WEST,express,24,20\n"
                "01,WEST,standard,48,\n",
                encoding="utf-8",
            )
            with self.assertRaisesRegex(ValueError, "present and unique"):
                summarize_shipments(path)
