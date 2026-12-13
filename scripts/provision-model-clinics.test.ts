import assert from "node:assert/strict";
import { test } from "node:test";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { readingFigure } from "../packages/db/prisma/learning-content/lesson-figures";
import {
  clinicLesson,
  clinicOpening,
  modelClinics,
} from "../packages/db/prisma/learning-content/model-clinics";
import {
  clinicLabs,
  terminalValue,
  thresholdCosts,
} from "../packages/db/prisma/learning-content/model-clinics/calculations";
import { clinicText } from "../packages/db/prisma/learning-content/model-clinics/model";
import {
  observedCorrelation,
  vietnamMix,
} from "../packages/db/prisma/learning-content/financial-investment/vietnam-models";

test("all five courses have separate bilingual theory, case, practice and solution blocks", () => {
  const keys = new Set<string>();
  const labs = new Set<string>();
  for (const [course, clinics] of Object.entries(modelClinics)) {
    assert.equal(clinics.length, 3, course);
    for (const clinic of clinics) {
      assert(!keys.has(clinic.key));
      keys.add(clinic.key);
      assert(clinicLesson(clinic).startsWith(course + "-"));
      assert(clinicOpening(course, clinic).startsWith(course + "-"));
      assert(clinic.sources.length > 0);
      assert(clinic.theory.length >= 2);
      assert.equal(new Set(clinic.check.options.map(([en]) => en)).size, 3);
      assert.equal(new Set(clinic.check.options.map(([, vi]) => vi)).size, 3);
      if (clinic.lab) labs.add(clinic.lab);
      const blocks = [0, 1].map((lang) =>
        readingBlocks(clinicText(clinic, lang as 0 | 1)),
      );
      for (const [lang, body] of blocks.entries()) {
        const index = lang as 0 | 1;
        assert(body[0]?.content.includes(clinic.theory[1]![index]));
        assert.equal(body.filter(({ kind }) => kind === "answer").length, 1);
        assert.equal(
          body.find(({ kind }) => kind === "answer")?.content,
          clinic.solution[index],
        );
        assert(
          !body
            .filter(({ kind }) => kind !== "answer")
            .some(({ content }) => content.includes(clinic.solution[index])),
        );
        const key = body[1]?.content.replace("::reading-figure ", "") ?? "";
        assert.deepEqual(readingFigure(key)?.target, {
          id: clinicLesson(clinic),
        });
        if (clinic.lab)
          assert(
            body.some(
              ({ kind, content }) =>
                kind === "directive" &&
                content === "::model-clinic-lab " + clinic.lab,
            ),
          );
        for (const source of clinic.sources)
          assert(body.at(-1)?.content.includes(new URL(source.url).href));
      }
      assert.deepEqual(
        blocks[0]?.map(({ kind }) => kind),
        blocks[1]?.map(({ kind }) => kind),
      );
      if (clinic.figure.kind === "matrix") {
        for (const row of clinic.figure.rows)
          assert.equal(row.cells.length, clinic.figure.columns.length);
      }
    }
  }
  assert.equal(keys.size, 15);
  assert.deepEqual(labs, new Set(clinicLabs));
});

test("interactive cases reproduce teaching examples and boundary behavior", () => {
  assert.equal(terminalValue(100, 10, 5), 2_000);
  assert.equal(terminalValue(100, 4, 4), null);
  assert.equal(terminalValue(100, 4, 5), null);
  assert.equal(Math.round(terminalValue(100, 9.6, 4)!), 1_786);
  assert.deepEqual(thresholdCosts(20_000, 100_000, 50), [
    { cost: 2_200_000, flags: 30, feasible: true },
    { cost: 1_560_000, flags: 70, feasible: false },
  ]);
  assert.deepEqual(
    thresholdCosts(20_000, 40_000, 70).map(({ cost }) => cost),
    [1_000_000, 1_080_000],
  );
  assert(vietnamMix(0.5, 0.9).sd > vietnamMix(0.5, observedCorrelation).sd);
  assert.equal(vietnamMix(1, 0.9).sd, vietnamMix(1, observedCorrelation).sd);
});
