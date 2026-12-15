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
  catalogMatches,
  catalogProgram,
  catalogSort,
  readCoursePrograms,
  sortCatalog,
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

test("program filtering, Vietnamese aliases, ordering, and editable multi-track membership", () => {
  const common = { description: null, descriptionVi: null };
  const data = [
    { ...common, title: "Alpha", titleVi: "Áp dụng", programs: ["ECOMMERCE" as const] },
    { ...common, title: "Gamma", titleVi: "Định giá", programs: ["FINANCE_BANKING" as const, "FINTECH" as const] },
    { ...common, title: "Beta", titleVi: "Chưa phân loại", programs: [] },
  ];
  assert(catalogMatches(data[0]!, "thuong mai dien tu"));
  assert(catalogMatches(data[0]!, "TMĐT"));
  assert(catalogMatches(data[1]!, "cong nghe tai chinh"));
  assert(catalogMatches(data[1]!, "Dinh gia"));
  assert(!catalogMatches(data[2]!, "fintech"));
  assert.deepEqual(sortCatalog(data, "program", "en").map(({ title }) => title), ["Gamma", "Alpha", "Beta"]);
  assert.deepEqual(sortCatalog(data, "title", "vi").map(({ title }) => title), ["Alpha", "Beta", "Gamma"]);
  assert.equal(catalogProgram("ecommerce"), "ECOMMERCE");
  assert.equal(catalogProgram(["ecommerce"]), undefined);
  assert.equal(catalogSort("toString"), "recent");
  assert.equal(catalogHref("mine", "CRM", undefined, "list", { program: "ECOMMERCE", sort: "title" }), "/courses?view=mine&q=CRM&layout=list&program=ecommerce&sort=title");
  const form = new FormData();
  assert.equal(readCoursePrograms(form), undefined);
  form.set("programs-present", "1");
  assert.deepEqual(readCoursePrograms(form), []);
  for (const value of ["ecommerce", "fintech", "ecommerce"]) form.append("program", value);
  assert.deepEqual(readCoursePrograms(form), ["FINTECH", "ECOMMERCE"]);
  form.append("program", "unregistered");
  assert.throws(() => readCoursePrograms(form));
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
