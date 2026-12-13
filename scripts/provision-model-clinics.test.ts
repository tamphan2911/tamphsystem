import assert from "node:assert/strict";
import { test } from "node:test";
import { existsSync } from "node:fs";
import { clinicQuestions } from "./provision-model-clinics";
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
  assert.deepEqual(
    Object.values(modelClinics).map((clinics) => clinics.length),
    [7, 8, 8, 5, 9],
  );
  for (const [course, clinics] of Object.entries(modelClinics)) {
    assert.equal(
      new Set(clinics.map(({ module }) => module)).size,
      clinics.length,
      course,
    );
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
        for (const source of clinic.sources) {
          assert(body.at(-1)?.content.includes(source.url));
          if (source.url.startsWith("/"))
            assert(existsSync("apps/web/public" + source.url));
          else assert.equal(new URL(source.url).protocol, "https:");
        }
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
  assert.equal(keys.size, 37);
  assert.deepEqual(labs, new Set(clinicLabs));
});

test("applied variants go only into matching blueprint pools", () => {
  const sections = Object.values(modelClinics)
    .flat()
    .filter(({ applied }) => applied);
  assert.equal(sections.length, 22);
  for (const clinic of sections) {
    const applied = clinic.applied!;
    assert.equal(new Set(applied.correct).size, 2);
    assert(applied.correct.every((index) => index >= 0 && index < 4));
    for (const lang of [0, 1] as const)
      assert.equal(
        new Set(applied.options.map((option) => option[lang])).size,
        4,
      );
    const row = { poolKey: clinic.module, points: 1, count: 1 };
    assert.deepEqual(
      clinicQuestions(
        clinic,
        [{ ...row, kind: "MATCHING", difficulty: "MEDIUM" }],
        "test",
        "bank",
      ),
      [],
    );
    const items = clinicQuestions(
      clinic,
      [
        { ...row, kind: "SINGLE_CHOICE", difficulty: "EASY" },
        { ...row, kind: "MULTIPLE_CHOICE", difficulty: "HARD" },
      ],
      "test",
      "bank",
    );
    assert.equal(items.length, 2);
    assert.equal(items[1]?.difficulty, "HARD");
    assert.equal(items[1]?.poolKey, clinic.module);
    assert.deepEqual(
      (items[1]?.definition as { correct: number[] }).correct,
      applied.correct,
    );
    assert.deepEqual(
      (items[1]?.definitionVi as { correct: number[] }).correct,
      applied.correct,
    );
  }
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
