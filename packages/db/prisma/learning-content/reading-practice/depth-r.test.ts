import assert from "node:assert/strict";
import { test } from "node:test";
import { readingBlocks } from "../../../../../apps/web/sites/learn/lib/readingBlocks";
import { readingExpansions } from "../../../../../scripts/provision-reading-depth";
import { expandReading, readingProseWordCount } from "../reading-depth";
import { readingHeadings } from "../reading-structure";
import { lessonVariationHeading, structuredReading } from "../structured-readings";
import { buildUelCourse } from "../uel";
import { financeRModules } from "../uel/finance-r";
import { rFinanceDepth } from "./depth-r";

const courseId = "financial-software-r";
const { modules } = buildUelCourse(courseId, financeRModules, { legacy: true });
const existingRevisions = new Set(
  [
    "r-portfolios-covariance",
    "r-risk-var",
    "r-volatility-variance-update",
    "r-ml-simple-fit",
  ].map((key) => `${courseId}-${key}-concept`),
);

test("R for Finance covers all 77 readings without replacing earlier revisions", () => {
  const catalog = modules.flatMap(({ id, sessions }) =>
    sessions
      .filter(({ type }) => type === "LESSON_TEXT")
      .map(({ key }) => `${id}-${key}`),
  );
  assert.equal(catalog.length, 77);
  assert.deepEqual(
    Object.keys(rFinanceDepth).sort(),
    catalog.filter((id) => !existingRevisions.has(id)).sort(),
  );
  for (const id of existingRevisions) assert(readingExpansions[id], id);
});

test("R reading expansions keep bilingual edits, code, and previous answers intact", () => {
  const notes = [
    "Instructor note: report the units on your last line.",
    "Ghi chú giảng viên: ghi đơn vị ở dòng kết quả cuối.",
  ] as const;

  for (const [order, module] of modules.entries()) {
    for (const session of module.sessions) {
      const id = `${module.id}-${session.key}`;
      const expansion = rFinanceDepth[id];
      if (!expansion) continue;
      const row = {
        ...session,
        id,
        module: {
          id: module.id,
          order: order + 1,
          course: { id: courseId, title: "R for Finance" },
        },
      };
      const heading = lessonVariationHeading(row);
      const published = structuredReading(row, id);
      assert(published, id);
      for (const lang of [0, 1] as const) {
        const original = published[lang];
        const saved = original.replace("\n\n", "\n\n" + notes[lang] + "\n\n");
        const revised = expandReading(saved, expansion, lang, "notes", heading);
        const lines = revised.split("\n");
        let cursor = 0;
        for (const line of saved.split("\n")) {
          const index = lines.indexOf(line, cursor);
          assert(index >= cursor, `${id}: dropped saved text ${line}`);
          cursor = index + 1;
        }
        const fences = (body: string) =>
          body.match(/^\x60{3}[^\n]*\n[\s\S]*?^\x60{3}$/gm) ?? [];
        assert.deepEqual(fences(revised), fences(saved), id);
        assert.equal(
          readingBlocks(revised).filter(({ kind }) => kind === "answer").length,
          2,
          id,
        );
        for (const section of ["concept", "method", "practice"] as const) {
          assert(revised.includes("## " + readingHeadings[section][lang]), id);
        }
        assert(readingProseWordCount(revised) > 150, id);
        assert(revised.includes(expansion.practice[1][lang]), id);
      }
    }
  }
});
