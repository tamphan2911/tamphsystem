import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { courseReadingsWithNotes } from "../apps/web/sites/learn/lib/courseReadings";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { readingFigure } from "../packages/db/prisma/learning-content/lesson-figures";
import { statisticsAuditFigures } from "../packages/db/prisma/learning-content/statistics/audit-figures";
import { statisticsMidtermScope, statisticsScope } from "../packages/db/prisma/learning-content/statistics/exams";
import { buildStatisticsModules } from "./provision-statistics";
import { statisticsAuditAdditions } from "./provision-statistics-manual-audit";

test("Statistics couples each theory session with one independent check and scopes the graded preparation", () => {
  const modules = buildStatisticsModules();
  const rows = modules.flatMap((module) => module.sessions.create);
  const additions = statisticsAuditAdditions();
  assert.equal(rows.length, 92);
  assert.equal(additions.size, 67);
  const figures = new Set<string>();
  for (const row of rows) {
    if (row.type === "LESSON_TEXT") {
      const part = additions.get(row.id!)!;
      for (const body of part.after) {
        const blocks = readingBlocks(body);
        assert.equal(blocks.filter(({ kind }) => kind === "answer").length, 1, row.id);
        for (const { kind, content } of blocks) {
          if (kind !== "directive") continue;
          const key = content.replace("::reading-figure ", "");
          const figure = readingFigure(key);
          assert.ok(figure && "id" in figure.target && figure.target.id === row.id, key);
          figures.add(key);
        }
      }
    } else if (row.type === "EXERCISE_QUIZ") {
      const scope = row.id === "statistics-midterm" ? statisticsMidtermScope
        : row.id === "statistics-final" ? statisticsScope
          : [row.id!.slice("statistics-".length, -"-review".length)];
      for (const body of additions.get(row.id!)!.after) {
        assert.deepEqual([...body.matchAll(/\/sessions\/statistics-([^\)]+)-textbook-chapter-practice-v1/g)].map((m) => m[1]), scope);
        assert.ok(readingBlocks(body).every(({ kind }) => kind === "text"));
      }
    }
  }
  assert.deepEqual([...figures].sort(), Object.keys(statisticsAuditFigures).sort());
  const group = courseReadingsWithNotes("statistics", modules.map(({ id }) => id)).groups.find(({ id }) => id === "statistics-textbook-excerpts");
  assert.equal(group?.items.length, 8);
  for (const unit of statisticsScope) assert.ok(existsSync(`apps/web/public/course-materials/further-reading/opening-stats-${unit}.pdf`));
});

test("figures reconstruct counts and areas using their declared units", () => {
  const hist = statisticsAuditFigures["stats-audit-bin-density"].panels[0]!.plot.frames[0]!;
  assert.deepEqual(hist.rects?.map(([x0, x1, y0, y1]) => (x1 - x0) * (y1 - y0)), [10, 8, 12]);
  const area = statisticsAuditFigures["stats-audit-uniform-area"].panels[0]!.plot.frames[0]!.rects![0]!;
  assert.equal((area[1] - area[0]) * (area[3] - area[2]), 0.25);
  const ci = statisticsAuditFigures["stats-audit-ci-width"].panels[0]!.plot.frames[0]!.lines!;
  const se = Math.sqrt(0.4 * 0.6 / 400);
  assert.deepEqual(ci.map((line) => line.points.map(([percent]) => percent)), [1.96, 1.282].map((z) => [-1, 1].map((direction) => Number((40 + direction * 100 * z * se).toFixed(1)))));
  const screen = statisticsAuditFigures["stats-audit-bayes-tree"].rows;
  assert.equal(Number(screen[0].cells[0][0]) + Number(screen[1].cells[0][0]), Number(screen[2].cells[0][0]));
  assert.equal((100 * Number(screen[0].cells[0][0]) / Number(screen[2].cells[0][0])).toFixed(1), "50.6");
});
