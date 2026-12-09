import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import {
  savingsCapstoneBody,
  savingsCapstoneDir,
  savingsCapstoneFiles,
} from "./savings-capstone";

const publicFiles = new URL("../../../../../apps/web/public/", import.meta.url);
const read = (name: string) =>
  readFileSync(new URL(`.${savingsCapstoneDir}/${name}`, publicFiles), "utf8");

test("both capstone lessons link to every project file once", () => {
  for (const body of savingsCapstoneBody) {
    assert.match(body, /python -m unittest -v/);
    assert.match(body, /python savings_app.py/);
    assert.doesNotMatch(body, /###? Key terms/);
    for (const name of savingsCapstoneFiles) {
      assert.equal(body.split(`](${savingsCapstoneDir}/${name})`).length, 2);
      assert.ok(read(name).length > 100);
    }
  }
});

test("the downloadable suite fails the untouched starter and passes completed headless code", () => {
  const core = read("savings_core.py")
    .replace(
      '    raise NotImplementedError("Complete parse_inputs")',
      `    import re

    limits = ((principal_text, PRINCIPAL_LIMIT, r"[0-9]+(?:\\.[0-9]{1,2})?", "principal"),
              (rate_text, RATE_LIMIT, r"[0-9]+(?:\\.[0-9]{1,4})?", "rate"),
              (years_text, YEAR_LIMIT, r"[0-9]+", "years"))
    values = []
    for original, maximum, pattern, field in limits:
        text = original.strip()
        if not re.fullmatch(pattern, text):
            raise ValueError(f"Invalid {field}")
        value = Decimal(text)
        if value > maximum:
            raise ValueError(f"{field} exceeds the allowed maximum")
        values.append(value)
    return values[0], values[1], int(values[2])`,
    )
    .replace(
      '    raise NotImplementedError("Complete project_balance")',
      `    from decimal import localcontext

    with localcontext() as context:
        context.prec = 400  # Enough for the exact power with these bounded inputs.
        factor = 1 + rate_percent / 100
        return (principal * factor ** years).quantize(CENT, rounding=ROUND_HALF_UP)`,
    );
  const app = read("savings_app.py").replace(
    '    raise NotImplementedError("Complete on_calculate")',
    `    try:
        values = parse_inputs(*read_fields())
    except ValueError as error:
        show_message(f"Error: {error}")
        return
    show_message(f"Ending balance: {project_balance(*values):.2f}")`,
  );

  const verify = (code: string, desktop: string) =>
    spawnSync(
      process.env.PYTHON_BIN ?? "python",
      [
        "-c",
        `
import json
import subprocess
import sys
import tempfile
from pathlib import Path

with tempfile.TemporaryDirectory() as directory:
    for name, content in json.load(sys.stdin).items():
        Path(directory, name).write_text(content, encoding="utf-8")
    sys.exit(subprocess.call([sys.executable, "-m", "unittest", "-v"], cwd=directory))
`,
      ],
      {
        input: JSON.stringify({
          "savings_core.py": code,
          "savings_app.py": desktop,
          "test_savings.py": read("test_savings.py"),
          "acceptance_cases.csv": read("acceptance_cases.csv"),
        }),
        encoding: "utf8",
        timeout: 15000,
      },
    );
  const unfinished = verify(read("savings_core.py"), read("savings_app.py"));
  assert.equal(
    unfinished.status,
    1,
    unfinished.error?.message ?? unfinished.stderr,
  );
  assert.match(unfinished.stderr, /NotImplementedError: Complete parse_inputs/);
  const completed = verify(core, app);
  assert.equal(
    completed.status,
    0,
    completed.error?.message ?? completed.stderr,
  );
  assert.match(completed.stderr, /Ran 4 tests/);
  const annualRounding = core.replace(
    "return (principal * factor ** years).quantize(CENT, rounding=ROUND_HALF_UP)",
    `for _ in range(years):
            principal = (principal * factor).quantize(CENT, rounding=ROUND_HALF_UP)
        return principal.quantize(CENT, rounding=ROUND_HALF_UP)`,
  );
  const invalid = verify(annualRounding, app);
  assert.equal(invalid.status, 1, invalid.error?.message ?? invalid.stderr);
  assert.match(invalid.stderr, /case='round_once_not_annually'/);
});
