import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { courseReadings } from "../lib/courseReadings";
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

test("all published courses have a reading sidebar, and every existing reading PDF is listed once", () => {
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
  const directory = new URL(
    "../../../public/course-materials/further-reading/",
    import.meta.url,
  );
  const all = readdirSync(directory).filter((name) => name.endsWith(".pdf"));
  assert.deepEqual(
    [...paths].map((path) => path.split("/").at(-1)).sort(),
    all.sort(),
  );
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
  assert.equal(intro.match(/\.pdf" download=/g)?.length, 8);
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
  assert.doesNotMatch(links, /\bdownload=|Textbook excerpts/);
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
