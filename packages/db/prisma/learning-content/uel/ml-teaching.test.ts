import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { readCompletionCheck } from "../../../../../apps/web/sites/learn/lib/completionRules";
import { machineLearningModules } from "./machine-learning";
import { mlTeaching, mlTeachingUpdates, mlWorksheetData } from "./ml-teaching";
import fingerprints from "./ml-teaching-stock.json";

test("each ML section has a concept, a checked example, and independent bilingual practice", () => {
  assert.deepEqual(
    Object.keys(mlTeaching),
    machineLearningModules.map(({ key }) => key),
  );
  const plans = mlTeachingUpdates();
  assert.equal(new Set(plans.map(({ id }) => id)).size, 24);
  for (const [key, unit] of Object.entries(mlTeaching)) {
    const id = `machine-learning-${key}-${unit.concept}`;
    const [concept, example, practice] = ["concept", "worked", "practice"].map(
      (suffix) => {
        const row = plans.find((entry) => entry.id === `${id}-${suffix}`);
        assert.ok(
          row && fingerprints[row.id as keyof typeof fingerprints],
          `${id}-${suffix}`,
        );
        return row;
      },
    );
    assert.ok(concept && example && practice);
    const check = readCompletionCheck(example.completionCheck);
    assert.ok(
      check?.promptVi && check.explanationVi && check.optionsVi?.length === 3,
      example.id,
    );
    for (const [lang, prop] of ["content", "contentVi"].entries()) {
      const contentKey = prop as "content" | "contentVi";
      assert.ok(concept[contentKey].includes(unit.boundary[lang as 0 | 1]));
      for (const step of unit.steps)
        assert.ok(example[contentKey].includes(step[lang as 0 | 1]));
      assert.ok(!practice[contentKey].includes(unit.problem[lang as 0 | 1]));
      assert.match(
        practice[contentKey],
        /::reading-answer[\s\S]+::end-reading-answer/,
      );
      assert.doesNotMatch(concept[contentKey] + example[contentKey], /\.pdf\)/);
    }
  }
});

test("worksheet downloads resolve to one independent lesson in the matching language", () => {
  const plans = mlTeachingUpdates();
  for (const item of mlWorksheetData()) {
    const path = `/course-materials/further-reading/${item.file}.pdf`;
    const field = item.language === "en" ? "content" : "contentVi";
    assert.equal(
      plans.filter((entry) => entry[field].includes(path)).length,
      1,
    );
    assert.equal(
      readFileSync(
        new URL("../../../../../apps/web/public" + path, import.meta.url),
      )
        .subarray(0, 5)
        .toString(),
      "%PDF-",
    );
  }
});
