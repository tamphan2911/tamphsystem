import assert from "node:assert/strict";
import { test } from "node:test";
import {
  courseIntroductions,
  formatCourseIntroduction,
} from "../../../../../packages/db/prisma/learning-content/course-introductions";
import { completedUELCourses } from "../../../../../packages/db/prisma/learning-content/uel";
import {
  catalogHref,
  catalogLayout,
  splitCourseDescription,
} from "./courseCatalog";

test("catalog layouts preserve enrollment scope, filters, and search", () => {
  assert.equal(catalogLayout(undefined), "grid");
  assert.equal(catalogLayout(["list", "grid"]), "grid");
  assert.equal(catalogLayout("list"), "list");
  const list = new URL(
    catalogHref("mine", "phân tích", "INTERMEDIATE", "list"),
    "https://learn.example",
  );
  assert.deepEqual(Object.fromEntries(list.searchParams), {
    view: "mine",
    q: "phân tích",
    level: "INTERMEDIATE",
    layout: "list",
  });
  assert.equal(catalogHref("all", "", undefined, "grid"), "/courses");
});

test("every published course introduction separates a catalog summary and bilingual detail", () => {
  for (const id of [
    "introduction-to-python-in-finance",
    "python-data-science",
    "microeconomics",
    "macroeconomics-1",
    "research-methods-finance-banking",
    ...completedUELCourses.map(({ id }) => id),
  ]) {
    assert(Object.hasOwn(courseIntroductions, id), id);
  }
  for (const intro of Object.values(courseIntroductions)) {
    for (const locale of [0, 1] as const) {
      const copy = formatCourseIntroduction(intro, locale);
      const { summary, overview } = splitCourseDescription(copy);
      assert.equal(summary, intro.summary[locale]);
      assert.equal(overview.match(/^### /gm)?.length, 3);
      assert((overview.match(/^- /gm)?.length ?? 0) >= 3);
      assert(!/syllabus|theo đề cương|UEL/i.test(copy));
    }
  }
  assert.deepEqual(splitCourseDescription("  An older introduction.  "), {
    summary: "An older introduction.",
    overview: "",
  });
  assert.deepEqual(splitCourseDescription("Summary.\r\n \r\nDetails."), {
    summary: "Summary.",
    overview: "Details.",
  });
});
