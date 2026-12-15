import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { courseReadings } from "../apps/web/sites/learn/lib/courseReadings";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { bisFulfillmentOpeningDepth } from "../packages/db/prisma/learning-content/business-information-systems/fulfillment-opening-depth";
import { bisOpen, bookChapter } from "../packages/db/prisma/learning-content/business-information-systems/model";
import { handoffFigures } from "../packages/db/prisma/learning-content/data-visualization/handoff-depth";
import { fintechCanvasOpeningDepth } from "../packages/db/prisma/learning-content/fintech-entrepreneurship/canvas-opening-depth";
import { fintechCourseId, sources } from "../packages/db/prisma/learning-content/fintech-entrepreneurship/model";
import { readingFigure } from "../packages/db/prisma/learning-content/lesson-figures";
import {
  researchExcerptPdf,
  researchExcerpts,
  researchMethodsId,
  type ResearchExcerpt,
} from "../packages/db/prisma/learning-content/research-methods/textbook";
import { queryTrace } from "../packages/db/prisma/learning-content/sql/query-depth";
import { lessonQuality, localResource } from "./learn-quality-metrics";
import { researchAuditAdditions } from "./provision-research-manual-audit";
import {
  applyQualityAddition,
  qualityPass,
} from "./provision-learn-quality-pass";

test("the quality pass keeps prior content and does not duplicate additions on retry", () => {
  for (const [course, lessons] of Object.entries(qualityPass)) {
    for (const [key, addition] of Object.entries(lessons)) {
      const old =
        "Instructor wording.\n\n::reading-answer\n\nOriginal response.\n\n::end-reading-answer";
      const count = (body: string) =>
        readingBlocks(body).filter((block) => block.kind === "answer").length;
      const body = [0, 1].map((n) => {
        const lang = n as 0 | 1;
        const updated = applyQualityAddition(old, addition, lang);
        assert.ok(updated.includes(old), course + " " + key);
        assert.equal(applyQualityAddition(updated, addition, lang), updated);
        return updated;
      });
      assert.equal(count(body[0]!), count(body[1]!), course + " " + key);
    }
  }
});

test("each research textbook excerpt is in the course sidebar and linked at a specific lesson", () => {
  const library = courseReadings(researchMethodsId, []);
  const excerpts = library.groups.find(
    (group) => group.id === "textbook-excerpts",
  );
  assert.ok(library.book?.author.includes("Bhattacherjee"));
  const assignments = [
    ...Object.values(qualityPass[researchMethodsId]).map(({ before }) => before),
    ...[...researchAuditAdditions().values()].map(({ after }) => after),
  ];
  for (const key of Object.keys(researchExcerpts) as ResearchExcerpt[]) {
    const href = researchExcerptPdf(key);
    assert.ok(existsSync("apps/web/public" + href), href);
    assert.ok(
      excerpts?.items.some(({ pdf }) => pdf === href),
      href,
    );
    assert.ok(
      assignments.some((passages) => passages.every((text) => text.includes(href))),
      href,
    );
  }
});

test("the chart resolves to a registered figure and the SQL solution stays collapsed", () => {
  assert.equal(
    readingFigure("viz-handoff-matched-rate"),
    handoffFigures["viz-handoff-matched-rate"],
  );
  const added =
    qualityPass.sql["query-foundations-textbook-sort-and-distinct-v1"];
  for (const lang of [0, 1] as const) {
    const body = applyQualityAddition("Existing SQL theory", added, lang);
    const blocks = readingBlocks(body);
    assert.ok(
      blocks.some(
        (block) =>
          block.kind === "text" && block.content.includes(queryTrace.sort),
      ),
    );
    assert.ok(
      blocks.some(
        (block) =>
          block.kind === "answer" &&
          block.content.includes(queryTrace.practice),
      ),
    );
    assert.ok(
      !blocks.some(
        (block) =>
          block.kind === "text" && block.content.includes(queryTrace.practice),
      ),
    );
  }
});

test("the Canvas opening and sidebar point to the same textbook PDF and keep practice unspoiled", () => {
  const group = courseReadings(fintechCourseId, []).groups.find(({ id }) => id === "fintech-textbook-sample");
  assert.equal(group?.items[0]?.source, sources.introductionPdf);
  for (const lang of [0, 1] as const) {
    const body = fintechCanvasOpeningDepth(lang);
    assert.ok(body.includes(sources.introductionPdf + "#page=8"));
    const blocks = readingBlocks(body);
    assert.ok(blocks.some(({ kind, content }) => kind === "text" && content.includes("14/20") && content.includes("2/14")));
    assert.ok(blocks.some(({ kind, content }) => kind === "answer" && content.includes("15/24") && content.includes("1/15")));
    assert.ok(!blocks.some(({ kind, content }) => kind === "text" && content.includes("15/24")));
  }
});

test("the ERP fulfillment case keeps remaining units distinct from invoice balances", () => {
  for (const lang of [0, 1] as const) {
    const lesson = bisFulfillmentOpeningDepth(lang);
    assert.ok(lesson.includes(bisOpen.fulfillment[1]));
    assert.ok(lesson.includes(bookChapter(5, "The Fulfillment Process")[1]));
    const pdf = lesson.match(/\/course-materials\/[^)]+\.pdf/)?.[0];
    assert.ok(pdf && existsSync("apps/web/public" + pdf));
    const blocks = readingBlocks(lesson);
    assert.ok(blocks.some(({ kind, content }) =>
      kind === "answer" &&
      content.includes(lang ? "7,5 triệu" : "VND 7.5m") &&
      content.includes(lang ? "tổng còn phải thu 6 triệu đồng" : "total receivables are VND 6m"),
    ));
  }
});

test("triage keeps locales separate and doesn't flag a short executable lesson as thin", () => {
  const short = { words: 100, headings: 2, answers: 0, runnableBlocks: 0 };
  const row = {
    counted: true,
    isIntro: false,
    hasEnTitle: true,
    hasViTitle: true,
    hasEnContent: true,
    hasViContent: true,
    en: short,
    vi: { ...short, runnableBlocks: 1 },
  };
  assert.deepEqual(lessonQuality(row), ["short-en"]);
  assert.deepEqual(lessonQuality({ ...row, counted: false }), []);
  assert.deepEqual(lessonQuality({ ...row, hasViContent: false }), [
    "short-en",
    "missing-vi",
  ]);
  assert.equal(
    localResource("/course-materials/unit/note.pdf#page=2"),
    "/course-materials/unit/note.pdf",
  );
  assert.equal(
    localResource("/course-materials/%2e%2e/private.pdf"),
    undefined,
  );
  assert.equal(
    localResource("https://example.org/course-materials/note.pdf"),
    undefined,
  );
});
