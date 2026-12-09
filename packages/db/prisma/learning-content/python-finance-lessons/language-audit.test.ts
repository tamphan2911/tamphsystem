import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import { repairCsvExample } from "../../../../../scripts/provision-lesson-code";
import stock from "../python-finance.vi.json";
import { csvSchemaCode, csvSchemaLesson, csvSchemaSample } from "./csv-schema";
import { ledgerReadingNote, reviseLedgerReading } from "./ledger-reading-notes";
import { ledgerCases, py4eRoot } from "./remaster-cases";
import { beginnerPythonModules } from "./remaster";
import { viInheritedLesson } from "./vi-lesson-edits";
import { viOverview, viOverviews } from "./vi-overviews";

const python = (program: string, input?: string) => {
  const run = spawnSync(process.env.PYTHON_BIN ?? "python", ["-c", program], {
    encoding: "utf8",
    input,
    timeout: 6000,
  });
  assert.equal(run.status, 0, run.error?.message ?? run.stderr);
  return run.stdout.trimEnd().replaceAll("\r\n", "\n");
};
const codeOf = (content: string) =>
  /^```python\n([\s\S]*?)\n^```$/m.exec(content)?.[1];

test("Vietnamese overviews preserve the stock first example and add a code-based task", () => {
  const examples = [
    "1050.0",
    "Total: 130.00",
    "40",
    "1210.00",
    "PAYROLL Operating",
    "125",
    "100",
  ];
  for (const [i, key] of beginnerPythonModules.entries()) {
    const code = codeOf(repairCsvExample(stock.chapters[i]!.lesson)!)!;
    assert.ok(code, key);
    const body = viOverview(viOverviews[key], code);
    assert.equal(codeOf(body), code, key);
    assert.match(
      body,
      /\n## Tự luyện tập\n[\s\S]+\n::reading-answer\n[\s\S]+\n::end-reading-answer$/,
    );
    if (key !== "tkinter") assert.equal(python(code), examples[i], key);
    else {
      const noWindow = `import sys, types\n\nclass Widget:\n    def __init__(self, *args, **kwargs): pass\n    def grid(self, **kwargs): return None\n    def config(self, **kwargs): print(kwargs['text'])\n    def get(self): return next(inputs)\n    def title(self, *args): pass\n    def mainloop(self):\n        for _ in range(3): calculate()\n\ninputs = iter(['1000', 'abc', '0'])\nsys.modules['tkinter'] = types.SimpleNamespace(Tk=Widget, Entry=Widget, Label=Widget, Button=Widget)`;
      assert.equal(
        python(`${noWindow}\n${code}`),
        "1050.00\nEnter a numeric principal.\n0.00",
      );
    }
  }
});

test("Vietnamese fixes preserve code, links, and the intended example results", () => {
  const expectations: Record<string, string> = {
    "setup-first-program": "1350",
    "numbers-type-choices": "0071 int",
    "numbers-keyboard-and-output": "Trade total: 130.00",
    "control-boolean-tests":
      "True\nReview this transaction\nReview check finished",
    "control-if-else": "Approved 0",
    "functions-define-and-call": "58 100",
    "functions-trace-function": "40.0",
    "functions-scope-defaults": "40\n42",
    "strings-normalize-and-inspect": "fee: monthly service\nTrue\nTrue",
    "lists-slicing-and-sorting": "[20, -7, 50]\n[-7, 20, 50]",
    "tkinter-callback-and-validation":
      "Ending balance: 1,050.00\nEnter numeric values.",
  };
  let count = 0;
  for (const [i, module] of stock.modules.entries()) {
    for (const [key, entry] of Object.entries(module)) {
      const id = `${beginnerPythonModules[i]}-${key}`;
      const next = viInheritedLesson(id, entry.content);
      if (!next) continue;
      count++;
      const code = codeOf(next.contentVi);
      assert.equal(code, codeOf(entry.content), id);
      if (expectations[id] !== undefined) {
        assert.equal(
          python(
            code!,
            id === "numbers-keyboard-and-output" ? "4\n32.50\n" : undefined,
          ),
          expectations[id],
          id,
        );
      }
      assert.doesNotMatch(
        next.contentVi,
        /daily_interest|chia tầng|mất mọi tiết|lượt chia sẻ|phao được định dạng/,
      );
      if (id === "functions-trace-function")
        assert.match(next.contentVi, /annual_interest.*function-call\.svg/);
    }
  }
  assert.equal(count, 16);
  assert.equal(
    python("flows = [30, -18, 20, -7, 50]\nprint(flows[:3], flows[::2])"),
    "[30, -18, 20] [30, 20, 50]",
  );
});

test("CSV validation stops for broken headers and continues past malformed records", () => {
  for (const lang of [0, 1] as const) {
    const body = csvSchemaLesson(lang);
    assert.equal(codeOf(body), csvSchemaCode);
    assert.match(body, /^::reading-figure python-csv-fields$/m);
  }
  const run = (sample: string) =>
    python(
      csvSchemaCode.replace(
        JSON.stringify(csvSchemaSample),
        JSON.stringify(sample),
      ),
    );
  assert.equal(run(csvSchemaSample), "TX-01 Lunch, client 1200");
  assert.equal(
    run(csvSchemaSample.replace("amount_cents", "total")),
    "Missing columns: amount_cents",
  );
  assert.equal(
    run("id,memo,memo,amount_cents\nTX-01,a,b,1200\n"),
    "Duplicate column names",
  );
  assert.equal(run(""), "Missing columns: amount_cents, id, memo");
  assert.equal(
    run(
      'id,memo,amount_cents\nTX-01,"A, B",unknown\nTX-02,Missing\nTX-03,Extra,2,field\nTX-04,Zero,0\n',
    ),
    "Invalid amount in record 1\nWrong field count in record 2\nWrong field count in record 3\nTX-04 Zero 0",
  );
});

test("reading notes keep the assigned destination and only replace the original ending", () => {
  for (const key of beginnerPythonModules) {
    const [label, path] = ledgerCases[key].reading;
    const url = new URL(path, py4eRoot).href;
    for (const lang of [0, 1] as const) {
      const old = `Stock lesson\n\n${label[lang]} ${lang ? "(tiếng Anh)" : "(English)"}. [Source](${url})`;
      const final = reviseLedgerReading(key, old, lang);
      assert.equal(final, `Stock lesson\n\n${ledgerReadingNote(key, lang)}`);
      assert.ok(final.includes(`](${url})`));
      assert.equal(reviseLedgerReading(key, final, lang), final);
      assert.equal(
        reviseLedgerReading(key, `${old}\nInstructor note.`, lang),
        `${old}\nInstructor note.`,
      );
    }
  }
});
