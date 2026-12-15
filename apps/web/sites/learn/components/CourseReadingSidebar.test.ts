import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { courseReadings, courseReadingsWithNotes } from "../lib/courseReadings";
import { pythonFinanceReadings } from "../../../../../packages/db/prisma/learning-content/uel/python-finance-readings";
import { CourseReadingSidebar } from "./CourseReadingSidebar";

const published = [
  "financial-software-r",
  "financial-software-python",
  "introduction-to-python-in-finance",
  "machine-learning",
  "data-mining",
  "microeconomics",
  "macroeconomics-1",
  "macroeconomics-2",
  "large-scale-data-analytics",
  "crowdfunding-and-crowd-markets",
  "business-analysis",
  "fintech-entrepreneurship",
  "web-design-and-security",
  "econometrics",
  "business-information-systems",
  "basic-data-analysis",
  "research-methods-finance-banking",
];
const moduleIds = [
  "financial-software-r-r-charts",
  ...pythonFinanceReadings.map(({ moduleId }) => moduleId),
];

test("each catalog reading PDF is listed once and is a real file", () => {
  const paths = new Set<string>();
  for (const id of published) {
    const { book, groups } = courseReadings(id, moduleIds);
    assert.ok(book || groups.length, id);
    assert.equal(new Set(groups.map(({ id }) => id)).size, groups.length, id);
    for (const { items } of groups) {
      assert.ok(items.length, id);
      for (const { label, source, pdf } of items) {
        assert.ok(label.every(Boolean), id);
        assert.ok(source || pdf, id);
        if (source) assert.equal(new URL(source).protocol, "https:", id);
        for (const path of typeof pdf === "string" ? [pdf] : (pdf ?? [])) {
          assert.ok(!paths.has(path), path);
          paths.add(path);
          assert.equal(
            readFileSync(new URL(`../../../public${path}`, import.meta.url))
              .subarray(0, 5)
              .toString(),
            "%PDF-",
            path,
          );
        }
      }
    }
  }
  for (const file of ["py4e-files.pdf", "micro-market.pdf", "research-bhattacherjee-design.pdf"])
    assert.ok(paths.has("/course-materials/further-reading/" + file), file);
});

test("course sidebars distinguish original notes from textbook extracts and keep section scope", () => {
  const statistics = courseReadingsWithNotes("statistics", ["statistics-data-and-study-design"]);
  const extracts = statistics.groups.find((group) => group.id === "statistics-textbook-excerpts")?.items;
  assert.equal(extracts?.length, 1);
  assert.match(String(extracts?.[0]?.pdf), /opening-stats-data-and-study-design\.pdf$/);
  assert.ok(!statistics.groups.some((group) => group.id === "section-opening-notes"));
  const finance = courseReadingsWithNotes("corporate-finance", ["corporate-finance-foundations"]);
  const notes = finance.groups.find((group) => group.id === "section-opening-notes");
  assert.deepEqual(notes?.items[0]?.pdf, [
    "/course-materials/further-reading/opening-corporate-finance-foundations-en.pdf",
    "/course-materials/further-reading/opening-corporate-finance-foundations-vi.pdf",
  ]);
  assert.ok(!courseReadingsWithNotes("corporate-finance", []).groups.some((group) => group.id === "section-opening-notes"));
  const legacy = courseReadingsWithNotes("legacy-uuid", [], "Python for Data Science Masterclass");
  assert.equal(legacy.book?.title, "Python Data Science Handbook");
  assert.ok(legacy.groups.find(({ id }) => id === "selected-readings")?.items.every(({ source }) => source?.startsWith(legacy.book!.url)));
  assert.ok(legacy.groups.find(({ id }) => id === "masterclass-companion-excerpts")?.items.every(({ pdf, source }) => typeof pdf === "string" && !!source));
});

test("sidebar renders localized downloads, source links and category names", () => {
  const render = (courseId: string, language: "en" | "vi") =>
    renderToStaticMarkup(
      createElement(CourseReadingSidebar, {
        readings: courseReadings(courseId, moduleIds),
        language,
      }),
    );
  const micro = render("microeconomics", "vi");
  assert.match(micro, /id="support-materials"/);
  assert.match(micro, /Trích đoạn giáo trình/);
  assert.match(micro, /5\.1: Độ co giãn theo giá/);
  assert.match(
    micro,
    /href="\/course-materials\/further-reading\/micro-elasticity\.pdf" download/,
  );
  assert.match(micro, /Tải PDF \(tiếng Anh\)/);
  const intro = render("introduction-to-python-in-finance", "vi");
  assert.match(intro, /Chương 7: Đọc và ghi tệp văn bản/);
  assert.match(
    intro,
    /href="\/course-materials\/further-reading\/py4e-files\.pdf" download/,
  );
  assert.match(intro, /https:\/\/www\.py4e\.com\/html3\/07-files#persistence/);
  assert.match(
    intro,
    /https:\/\/docs\.python\.org\/3\.12\/library\/tkinter\.html#a-hello-world-program/,
  );
  assert.equal(intro.match(/\/py4e-[a-z]+\.pdf" download=/g)?.length, 8);
  assert.match(intro, /Tải PDF \(tiếng Anh\)/);
  assert.doesNotMatch(intro, /Tải PDF \(tiếng Việt\)/);
  const ml = render("machine-learning", "vi");
  assert.match(ml, /Phiếu thực hành/);
  assert.match(ml, /Tải PDF \(tiếng Việt\)/);
  assert.match(ml, /machine-learning-learning-vi\.pdf/);
  assert.doesNotMatch(ml, /machine-learning-learning-en\.pdf/);

  const links = render("business-analysis", "en");
  assert.match(links, /Selected readings/);
  assert.match(links, /IIBA: The Business Analysis Standard/);
  assert.match(links, /Companion textbook excerpts/);
  assert.match(links, /ba-bourgeois-profession\.pdf" download=/);
  assert.match(links, /Optional reading.*paid access/);
  const fintech = render("fintech-entrepreneurship", "vi");
  assert.match(fintech, /Giáo trình dùng để đọc thêm/);
  assert.match(fintech, /Khởi nghiệp tinh gọn \(đọc miễn phí\)/);
  assert.match(fintech, /third-party-risk\.pdf#page=20/);
  assert.doesNotMatch(micro, /mua quyền truy cập/);
  assert.equal(render("__proto__", "en"), "");
});

test("R visualization excerpts and Python practice guides stay scoped to the available modules", () => {
  const r = courseReadings("financial-software-r", []);
  assert.deepEqual(
    r.groups.map(({ id }) => id),
    ["r-manual-excerpts"],
  );
  const py = courseReadings("financial-software-python", [
    pythonFinanceReadings[0]!.moduleId,
  ]);
  const guides = py.groups.find(({ id }) => id === "practice-guides")?.items;
  assert.equal(guides?.length, 1);
  assert.equal(guides?.[0]?.pdf, pythonFinanceReadings[0]!.href);
});
