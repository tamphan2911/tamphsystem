from pathlib import Path
from tempfile import TemporaryDirectory
import unittest

import pandas as pd

from shipment_summary import summarize_shipments as summarize_in_pandas
from spark_shipment_summary import local_spark, read_shipments, summarize_shipments


class SparkShipmentSummaryTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.spark = local_spark()

    @classmethod
    def tearDownClass(cls):
        cls.spark.stop()

    def assert_matches_pandas(self, path):
        expected = summarize_in_pandas(path)
        actual = summarize_shipments(read_shipments(self.spark, path)).collect()
        self.assertEqual([row.hub for row in actual], list(expected.index))
        for row in actual:
            pandas_row = expected.loc[row.hub]
            for field in ("shipments", "observed", "on_time", "not_observed"):
                self.assertEqual(row[field], pandas_row[field])
            if pd.isna(pandas_row["on_time_rate"]):
                self.assertIsNone(row.on_time_rate)
            else:
                self.assertAlmostEqual(row.on_time_rate, pandas_row["on_time_rate"])

    def test_fixture_matches_pandas(self):
        path = Path(__file__).resolve().parents[5] / (
            "apps/web/public/course-materials/practice/large-scale-data-analytics/shipments.csv"
        )
        self.assert_matches_pandas(path)

    def test_all_missing_is_not_zero_and_ids_preserve_leading_zeros(self):
        with TemporaryDirectory() as temp:
            path = Path(temp, "test.csv")
            path.write_text(
                "shipment_id,hub,service,promised_hours,elapsed_hours\n"
                "01,WEST,express,24,\n"
                "1,WEST,standard,48,\n"
                "2,EAST,express,12,12\n",
                encoding="utf-8",
            )
            self.assert_matches_pandas(path)

    def test_reject_duplicate_and_negative_measurement(self):
        with TemporaryDirectory() as temp:
            path = Path(temp, "test.csv")
            header = "shipment_id,hub,service,promised_hours,elapsed_hours\n"
            for content, message in (
                ("01,WEST,express,24,0\n01,EAST,express,24,25\n", "unique"),
                ("01,WEST,express,24,-1\n", "invalid"),
            ):
                path.write_text(header + content, encoding="utf-8")
                with self.assertRaisesRegex(ValueError, message):
                    summarize_shipments(read_shipments(self.spark, path))
