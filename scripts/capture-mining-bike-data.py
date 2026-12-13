"""Reproduce the course's attributed, column-selected UCI Bike Sharing extract."""

import csv
import hashlib
import io
import json
import subprocess
import sys
from pathlib import Path
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parent.parent
URL = "https://archive.ics.uci.edu/static/public/275/bike+sharing+dataset.zip"
TITLE = "Bike Sharing (Fanaee-T, 2013), UCI Machine Learning Repository"
SOURCE = "https://doi.org/10.24432/C5W894"
LICENSE = "https://creativecommons.org/licenses/by/4.0/"


def capture():
    archive = subprocess.check_output(["curl", "-fLs", "--max-time", "30", URL])
    with ZipFile(io.BytesIO(archive)) as source:
        raw = source.read("day.csv")
    rows = [
        (r["dteday"], float(r["temp"]), int(r["weathersit"]), int(r["workingday"]), int(r["cnt"]))
        for r in csv.DictReader(io.StringIO(raw.decode("ascii")))
    ]
    assert len(rows) == len({row[0] for row in rows}) == 731
    return rows, hashlib.sha256(raw).hexdigest()


def write(*, check=False):
    rows, sha = capture()
    csv_file = ROOT / "apps/web/public/course-materials/practice/data-mining/bike-sharing-daily-2011-12.csv"
    json_file = ROOT / "packages/db/prisma/learning-content/mining-depth/bike-data.json"
    buffer = io.StringIO()
    writer = csv.writer(buffer, lineterminator="\n")
    writer.writerow(["date", "temp_index", "weather_code", "workday", "rentals", "source", "license"])
    writer.writerows([*row, SOURCE, LICENSE] for row in rows)
    doc = {
        "title": TITLE,
        "source": SOURCE,
        "license": LICENSE,
        "rawDayCsvSha256": sha,
        "fields": ["date", "temp_index", "weather_code", "workday", "rentals"],
    }
    data = json.dumps(doc, indent=2)[:-2] + ',\n  "rows": [\n' + ",\n".join(
        "    " + json.dumps(row) for row in rows
    ) + "\n  ]\n}\n"
    for file, body in [(csv_file, buffer.getvalue()), (json_file, data)]:
        if check:
            assert file.read_text(encoding="ascii") == body, file
        else:
            file.write_text(body, encoding="ascii", newline="\n")


if __name__ == "__main__":
    write(check="--check" in sys.argv[1:])
