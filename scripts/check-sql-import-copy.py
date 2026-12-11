"""Rehearse the authored CSV on a loopback PostgreSQL 16+ fixture."""

import os
from pathlib import Path

import psycopg
from psycopg.conninfo import conninfo_to_dict


url = os.environ["SQL_COURSE_DATABASE_URL"]
assert conninfo_to_dict(url).get("host") == "127.0.0.1"
assets = Path(__file__).resolve().parents[1] / "apps/web/public/course-materials/practice/sql"
csv = (assets / "import-batch.csv").read_bytes()
command = (
    "COPY batch_raw (line_no, payment_code, amount_text, note) "
    "FROM STDIN WITH (FORMAT csv, HEADER MATCH)"
)

with psycopg.connect(url) as conn, conn.cursor() as cur:
    assert conn.info.server_version >= 160000
    for lang in ("en", "vi"):
        download = (assets / f"filter-import-solution-{lang}.sql").read_text(encoding="utf-8")
        commands = (
            statement.strip()
            for statement in "\n".join(
                line for line in download.splitlines() if not line.startswith("--")
            ).split(";")
        )
        setup, embedded, classify, reconcile = [
            statement for statement in commands
            if statement and statement not in {"BEGIN", "ROLLBACK"}
        ]
        cur.execute(setup)
        with cur.copy(command) as copy:
            copy.write(csv)
        cur.execute("SELECT * FROM batch_raw ORDER BY line_no")
        copied = cur.fetchall()
        assert len(copied) == 8
        assert copied[0] == (1, "0007", " 0 ", "manual, checked")
        assert copied[1] == (2, "0042", None, None)
        assert copied[2] == (3, "0043", "", "")
        cur.execute(classify)
        rows = cur.fetchall()
        cur.execute(reconcile)
        assert cur.fetchone() == (8, 4, 4, 2, 2, 250000)
        cur.execute("TRUNCATE batch_raw")
        cur.execute(embedded)
        cur.execute("SELECT * FROM batch_raw ORDER BY line_no")
        assert cur.fetchall() == copied
        cur.execute(classify)
        assert cur.fetchall() == rows
        cur.execute("DROP TABLE batch_raw")
        print(f"{lang}: COPY, embedded rows, decisions and amounts agree")
