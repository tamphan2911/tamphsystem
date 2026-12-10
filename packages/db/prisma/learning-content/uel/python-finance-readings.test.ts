import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { financePythonModules } from "./finance-python";
import { buildUelCourse } from "./index";
import {
  pythonFinanceCourseId,
  pythonFinanceExcerpts,
  pythonFinanceExcerptsForSession,
  pythonFinanceReadings,
  pythonFinanceReadingsForSession,
  pythonTextbookForSession,
} from "./python-finance-readings";

test("Python practice PDFs are available from their assigned bilingual sessions", () => {
  const { modules } = buildUelCourse(
    pythonFinanceCourseId,
    financePythonModules,
  );
  const publicDir = new URL("../../../../../apps/web/public/", import.meta.url);
  assert.equal(new Set(pythonFinanceReadings.map(({ href }) => href)).size, 9);
  for (const reading of pythonFinanceReadings) {
    const module = modules.find(({ id }) => id === reading.moduleId);
    assert.ok(module, reading.moduleId);
    assert.match(
      reading.href,
      /^\/course-materials\/further-reading\/[a-z-]+\.pdf$/,
    );
    const file = readFileSync(new URL(`.${reading.href}`, publicDir));
    assert.equal(file.subarray(0, 5).toString(), "%PDF-", reading.href);
    for (const key of reading.sessions) {
      const session = module.sessions.find(
        (candidate) => candidate.key === key,
      );
      assert.ok(session?.content && session.contentVi, key);
      assert.deepEqual(
        pythonFinanceReadingsForSession(module.id, `${module.id}-${key}`),
        [reading],
      );
    }
  }
  assert.deepEqual(
    pythonFinanceReadingsForSession("unrelated", "unrelated-session"),
    [],
  );
  const links = pythonTextbookForSession("pandas", "nulls-concept");
  assert.equal(links.length, 1);
  assert.match(
    links[0]!.source,
    /^https:\/\/jakevdp.github.io\/PythonDataScienceHandbook\/03.04-/,
  );
  assert.deepEqual(pythonTextbookForSession("pandas", "unrelated"), []);
});

test("documentation excerpts cover all Python modules and map to their intended sessions", () => {
  const { modules } = buildUelCourse(
    pythonFinanceCourseId,
    financePythonModules,
  );
  const publicDir = new URL("../../../../../apps/web/public/", import.meta.url);
  const files = new Set(pythonFinanceExcerpts.map(({ href }) => href));
  assert.equal(files.size, 10);
  for (const entry of pythonFinanceExcerpts) {
    const bytes = readFileSync(new URL(`.${entry.href}`, publicDir));
    assert.equal(bytes.subarray(0, 5).toString(), "%PDF-", entry.href);
    const module = modules.find(
      ({ material }) => material.key === entry.module,
    )!;
    for (const key of entry.sessions) {
      assert.ok(
        module.sessions.some((session) => session.key === key),
        key,
      );
      assert.ok(
        pythonFinanceExcerptsForSession(entry.module, key).includes(entry),
      );
    }
  }
  assert.deepEqual(
    pythonFinanceExcerptsForSession("pandas", "nulls-practice"),
    [],
  );
  assert.deepEqual(
    pythonFinanceExcerptsForSession("python", "money-types-practice").map(
      ({ id }) => id,
    ),
    ["decimal"],
  );
  assert.deepEqual(
    pythonFinanceExcerptsForSession("pandas", "section-review-v1"),
    [],
  );
});

test("Python does not repeat library readings on orientations or unrelated sessions", () => {
  const { modules } = buildUelCourse(
    pythonFinanceCourseId,
    financePythonModules,
  );
  const none = (module: string, key: string) => {
    const id = `${pythonFinanceCourseId}-${module}`;
    assert.deepEqual(
      pythonFinanceReadingsForSession(id, `${id}-${key}`),
      [],
      key,
    );
    assert.deepEqual(pythonFinanceExcerptsForSession(module, key), [], key);
    assert.deepEqual(pythonTextbookForSession(module, key), [], key);
  };
  for (const { material } of modules) {
    none(material.key, `${material.key}-brief`);
    none(material.key, `${material.key}-decision-memo`);
    none(material.key, "section-review-v1");
  }
  for (const [module, key] of [
    ["series", "npv-practice"],
    ["series", "calendar-worked"],
    ["python", "environment-worked"],
    ["numpy", "axes-worked"],
    ["python-ml", "walk-forward-practice"],
    ["series", "series-forecast-lab"],
    ["plots", "scatter-plot-practice"],
    ["panels", "capm-practice"],
    ["volatility", "garch-practice"],
    ["python-ml", "targets-practice"],
  ] as const)
    none(module, key);
  assert.deepEqual(
    pythonFinanceExcerptsForSession(
      "python-ml",
      "python-ml-rolling-regression",
    ).map(({ id }) => id),
    ["time-series-split"],
  );
  assert.deepEqual(
    pythonFinanceExcerptsForSession("pandas", "pandas-table-lab").map(
      ({ id }) => id,
    ),
    ["merge-keys"],
  );
});
