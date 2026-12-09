import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { financePythonModules } from "./finance-python";
import { buildUelCourse } from "./index";
import {
  pythonFinanceCourseId,
  pythonFinanceReadings,
  pythonFinanceReadingsForSession,
} from "./python-finance-readings";

test("Python practice PDFs are available from their assigned bilingual sessions", () => {
  const { modules } = buildUelCourse(pythonFinanceCourseId, financePythonModules);
  const publicDir = new URL("../../../../../apps/web/public/", import.meta.url);
  assert.equal(new Set(pythonFinanceReadings.map(({ href }) => href)).size, 6);
  for (const reading of pythonFinanceReadings) {
    const module = modules.find(({ id }) => id === reading.moduleId);
    assert.ok(module, reading.moduleId);
    assert.match(reading.href, /^\/course-materials\/further-reading\/[a-z-]+\.pdf$/);
    const file = readFileSync(new URL(`.${reading.href}`, publicDir));
    assert.equal(file.subarray(0, 5).toString(), "%PDF-", reading.href);
    for (const key of reading.sessions) {
      const session = module.sessions.find((candidate) => candidate.key === key);
      assert.ok(session?.content && session.contentVi, key);
      assert.deepEqual(
        pythonFinanceReadingsForSession(module.id, `${module.id}-${key}`),
        [reading],
      );
    }
  }
  assert.deepEqual(
    pythonFinanceReadingsForSession(
      `${pythonFinanceCourseId}-volatility`,
      `${pythonFinanceCourseId}-volatility-volatility-brief`,
    ),
    [],
  );
});
