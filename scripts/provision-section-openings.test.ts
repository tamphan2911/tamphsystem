import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { sectionOpenings } from "../packages/db/prisma/learning-content/section-openings";
import { sectionOpeningFigures } from "../packages/db/prisma/learning-content/section-openings/figures";
import {
  openingBody,
  openingId,
} from "../packages/db/prisma/learning-content/section-openings/model";
import { provisionSectionOpenings } from "./provision-section-openings";

test("opening lessons teach before examples and contain their downloads", () => {
  assert.deepEqual(
    Object.fromEntries(
      Object.entries(sectionOpenings).map(([course, plans]) => [
        course,
        Object.keys(plans).length,
      ]),
    ),
    {
      "macroeconomics-1": 8,
      "macroeconomics-2": 8,
      statistics: 8,
      econometrics: 9,
      "econometrics-2": 10,
      "principles-of-accounting": 8,
      "corporate-finance": 7,
    },
  );
  for (const [course, plans] of Object.entries(sectionOpenings))
    for (const [key, plan] of Object.entries(plans)) {
      for (const lang of [0, 1] as const) {
        const id = openingId(course, key);
        const body = openingBody(course, key, plan, lang);
        const theory = plan.theory.at(-1)![1][lang];
        assert.ok(
          body.indexOf(theory) >= 0 &&
            body.indexOf(theory) < body.indexOf(plan.example[lang]),
          id,
        );
        assert.equal(
          readingBlocks(body).filter((block) => block.kind === "answer").length,
          1,
          id,
        );
        assert.deepEqual(
          sectionOpeningFigures[`opening-${course}-${key}`]?.target,
          { id },
        );
        const files = [
          ...body.matchAll(/\]\((\/course-materials\/[^)]+\.pdf)\)/g),
        ];
        assert.ok(files.length, id);
        for (const [, file] of files)
          assert.equal(
            readFileSync(`apps/web/public${file}`).subarray(0, 5).toString(),
            "%PDF-",
            file,
          );
      }
    }
});

const url = process.env.SECTION_OPENINGS_TEST_DATABASE_URL;
test(
  "the populated update preserves edits, IDs, schedule, and assessments",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = Error("Rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const list = () =>
              tx.session.findMany({
                where: {
                  module: { courseId: { in: Object.keys(sectionOpenings) } },
                },
                orderBy: { id: "asc" },
                include: { learnExercise: true },
              });
            const before = await list();
            const ids = new Set(
              Object.entries(sectionOpenings).flatMap(([course, plans]) =>
                Object.keys(plans).map((key) => openingId(course, key)),
              ),
            );
            const edited = before.find((row) => ids.has(row.id))!;
            await tx.session.update({
              where: { id: edited.id },
              data: { contentVi: edited.contentVi + "\n\nGhi chú riêng." },
            });
            const result = await provisionSectionOpenings(tx);
            assert.equal(
              Object.values(result).reduce((n, x) => n + x, 0),
              ids.size - 1,
            );
            assert.ok(
              (
                await tx.session.findUniqueOrThrow({ where: { id: edited.id } })
              ).contentVi?.endsWith("Ghi chú riêng."),
            );
            await tx.session.update({
              where: { id: edited.id },
              data: { contentVi: edited.contentVi },
            });
            assert.deepEqual(
              Object.values(await provisionSectionOpenings(tx)),
              [1],
            );
            assert.deepEqual(await provisionSectionOpenings(tx), {});
            const after = await list();
            assert.equal(after.length, before.length);
            for (const [i, row] of after.entries()) {
              const prior = before[i]!;
              if (!ids.has(row.id)) assert.deepEqual(row, prior);
              else
                assert.deepEqual(row, {
                  ...prior,
                  title: row.title,
                  titleVi: row.titleVi,
                  content: row.content,
                  contentVi: row.contentVi,
                });
            }
            for (const course of Object.keys(sectionOpenings))
              await validateCourseAssessments(tx, course);
            throw rollback;
          },
          { timeout: 60000 },
        ),
        (err) => err === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
