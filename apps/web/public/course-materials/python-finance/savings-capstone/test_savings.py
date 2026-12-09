import csv
import unittest
from decimal import Decimal
from pathlib import Path

from savings_app import on_calculate
from savings_core import parse_inputs, project_balance


def case_rows():
    path = Path(__file__).with_name("acceptance_cases.csv")
    with path.open(encoding="utf-8", newline="") as source:
        yield from csv.DictReader(source)


class SavingsTests(unittest.TestCase):
    def test_public_cases(self):
        for row in case_rows():
            fields = (row["principal"], row["rate_percent"], row["years"])
            with self.subTest(case=row["case"]):
                if row["expected"] == "Error":
                    with self.assertRaises(ValueError):
                        parse_inputs(*fields)
                    continue
                principal, rate, years = parse_inputs(*fields)
                self.assertIsInstance(principal, Decimal)
                self.assertIsInstance(rate, Decimal)
                self.assertIs(type(years), int)
                balance = project_balance(principal, rate, years)
                self.assertIsInstance(balance, Decimal)
                self.assertEqual(balance.as_tuple().exponent, -2)
                self.assertEqual(f"{balance:.2f}", row["expected"])

    def test_whitespace_and_exact_limits(self):
        self.assertEqual(parse_inputs(" 1000000000 ", " 100 ", " 50 "),
                         (Decimal("1000000000"), Decimal("100"), 50))

    def test_reject_non_plain_number_formats(self):
        for principal in ("1,000", "1e3", "1_000", "0.001"):
            with self.subTest(principal=principal), self.assertRaises(ValueError):
                parse_inputs(principal, "5", "2")
        with self.assertRaises(ValueError):
            parse_inputs("1000", "5.12345", "2")

    def test_callback_recovers_after_error_without_opening_tk(self):
        fields = iter((("1000", "bad", "2"), ("1000", "5", "2"), ("250", "5", "0")))
        seen = []
        for _ in range(3):
            on_calculate(lambda: next(fields), seen.append)
        self.assertEqual(len(seen), 3)
        self.assertTrue(seen[0].startswith("Error: "))
        self.assertTrue(seen[0][len("Error: "):].strip())
        self.assertEqual(seen[1:], ["Ending balance: 1102.50", "Ending balance: 250.00"])


if __name__ == "__main__":
    unittest.main()
