"""Synthetic six-column observations exercise the parser without a download."""
import unittest
from app import parse_sea_level

HEADER = "HDR centimeters GIA not applied 99900"


class SeaLevelTests(unittest.TestCase):
    def setUp(self):
        self.lines = [HEADER] + [
            f"{1993 + i/50:.3f} {4 if i < 50 else 6} 0 0 0 0"
            for i in range(110)
        ]

    def parse(self):
        return parse_sea_level("\n".join(self.lines))

    def test_baseline_and_missing_value(self):
        self.lines[2] = "1993.020 99900 0 0 0 0"
        rows, baseline = self.parse()
        self.assertEqual(len(rows), 109)
        self.assertEqual(baseline, 4)
        self.assertEqual(rows[0]["value_cm"], 0)
        self.assertEqual(rows[-1]["value_cm"], 2)

    def test_duplicate_time(self):
        self.lines[6] = self.lines[5]
        with self.assertRaises(ValueError):
            self.parse()

    def test_invalid_units(self):
        self.lines[0] = HEADER.replace("centimeters", "meters")
        with self.assertRaises(ValueError):
            self.parse()

    def test_nonfinite_value(self):
        self.lines[-1] = "1995.18 nan 0 0 0 0"
        with self.assertRaises(ValueError):
            self.parse()


if __name__ == "__main__":
    unittest.main()
